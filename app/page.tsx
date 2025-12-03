"use client"

import { useRef, useState, useEffect } from "react"
import * as faceapi from "@vladmandic/face-api"
import { Video, Activity, Sun, Mic, Zap, Play, Square, Settings, AlertTriangle, ShieldCheck, ScanFace } from "lucide-react"

// --- TYPES ---
interface EnvironmentalFactors {
  brightness: number
  contrast: number
  noise: number
  temperature: number
  humidity: number
}

export default function BiometricApp() {
  // --- REFS ---
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  // FIX: Dùng any để tránh lỗi Uint8Array strict mode
  const dataArrayRef = useRef<any>(null)
  
  // Ref cho luồng xử lý
  const detectionsRef = useRef<any[]>([]) 
  const isRunningRef = useRef(false)

  // --- STATE ---
  const [isSystemReady, setIsSystemReady] = useState(false) 
  const [isRunning, setIsRunning] = useState(false)
  const [statusText, setStatusText] = useState("Đang khởi tạo dịch vụ...")
  const [obstructionWarn, setObstructionWarn] = useState(false) // Cảnh báo vật cản
  
  const [metrics, setMetrics] = useState({ faceCount: 0, confidence: 0, processingTime: 0 })
  const [factors, setFactors] = useState<EnvironmentalFactors>({
    brightness: 0, contrast: 0, noise: 0, temperature: 0, humidity: 0
  })
  const [faceAccuracy, setFaceAccuracy] = useState<number>(0)

  // --- 1. KHỞI ĐỘNG MODULE ---
  useEffect(() => {
    const initSystem = async () => {
      try {
        const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/'
        await faceapi.nets.tinyFaceDetector.load(MODEL_URL)
        setIsSystemReady(true)
        setStatusText("Module nhận diện sẵn sàng")
      } catch (error) {
        console.error("Core Error:", error)
        setStatusText("Lỗi kết nối máy chủ nhận diện")
      }
    }
    initSystem()
  }, [])

  // --- 2. LOGIC PHÂN TÍCH ---
  const getNoiseLevel = (): number => {
    if (!analyserRef.current || !dataArrayRef.current) return 0
    analyserRef.current.getByteFrequencyData(dataArrayRef.current)
    let sum = 0
    const length = dataArrayRef.current.length
    for (let i = 0; i < length; i++) { sum += dataArrayRef.current[i] }
    return Math.min(100, (sum / length / 128) * 100)
  }

  const analyzeFrame = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    try {
      const imageData = ctx.getImageData(0, 0, width, height)
      const data = imageData.data
      let sumBrightness = 0, sumSquares = 0
      const sampleSize = 100 

      for (let i = 0; i < data.length; i += 4 * sampleSize) {
        const val = (data[i] * 0.299 + data[i+1] * 0.587 + data[i+2] * 0.114)
        sumBrightness += val
        sumSquares += val * val
      }
      
      const pixelCount = data.length / (4 * sampleSize)
      const mean = sumBrightness / pixelCount || 0
      const stdDev = Math.sqrt(Math.max(0, (sumSquares / pixelCount) - (mean * mean)))
      
      return { 
        brightness: Math.min(100, (mean / 255) * 100),
        contrast: Math.min(100, (stdDev / 80) * 100)
      }
    } catch (e) { return { brightness: 0, contrast: 0 } }
  }

  // --- 3. DRAW LOOP (60FPS) ---
  const drawLoop = () => {
    if (!isRunningRef.current || !videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d", { willReadFrequently: true })

    if (ctx && video.readyState === 4) {
      const dims = { width: video.videoWidth, height: video.videoHeight }
      if (canvas.width !== dims.width) faceapi.matchDimensions(canvas, dims)

      // Vẽ Video
      ctx.drawImage(video, 0, 0, dims.width, dims.height)

      // Vẽ Kết quả
      if (detectionsRef.current.length > 0) {
        try {
          const resized = faceapi.resizeResults(detectionsRef.current, dims)
          resized.forEach(det => {
            const { x, y, width, height } = det.box
            const score = det.score * 100
            
            // Logic màu sắc khung: Xanh (Tốt) -> Vàng (Cảnh báo) -> Đỏ (Xấu/Bị che)
            let boxColor = "#22c55e" // Green
            let statusLabel = "Xác thực"
            
            if (score < 50) {
                boxColor = "#ef4444" // Red
                statusLabel = "Bị che/Mờ"
            } else if (score < 75) {
                boxColor = "#eab308" // Yellow
                statusLabel = "Cần chỉnh lại"
            }

            // Vẽ khung
            ctx.strokeStyle = boxColor
            ctx.lineWidth = 3
            ctx.beginPath()
            // Vẽ góc bo tròn giả lập
            ctx.moveTo(x + 20, y)
            ctx.lineTo(x + width - 20, y)
            ctx.stroke()
            ctx.strokeRect(x, y, width, height)

            // Vẽ nền tag
            ctx.fillStyle = boxColor
            ctx.fillRect(x, y - 30, width, 30)
            
            // Vẽ chữ
            ctx.fillStyle = "#000"
            ctx.font = "bold 14px sans-serif"
            ctx.fillText(`${statusLabel}: ${score.toFixed(0)}%`, x + 5, y - 10)
          })
        } catch (e) {}
      }
    }
    
    if (isRunningRef.current) requestAnimationFrame(drawLoop)
  }

  // --- 4. DETECT LOOP (Async) ---
  const detectLoop = async () => {
    if (!isRunningRef.current || !videoRef.current || !canvasRef.current) return

    const startTime = performance.now()
    const video = videoRef.current
    
    if (video.readyState === 4) {
      try {
        // Nhận diện (TinyFaceDetector)
        const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.3 })
        const detections = await faceapi.detectAllFaces(video, options)
        
        detectionsRef.current = detections 
        
        // Phân tích môi trường
        const canvas = canvasRef.current
        const ctx = canvas.getContext("2d", { willReadFrequently: true })
        if (ctx) {
           const { brightness, contrast } = analyzeFrame(ctx, canvas.width, canvas.height)
           const noise = getNoiseLevel()
           
           const currentFactors = {
            brightness, contrast, noise,
            temperature: 25 + (brightness > 50 ? (brightness-50)*0.1 : 0),
            humidity: 60 - (contrast * 0.1)
           }
           setFactors(currentFactors)
           
           // Tính điểm chính xác
           let score = 98
           score -= Math.abs(currentFactors.brightness - 50) * 1.5 
           if (currentFactors.contrast < 40) score -= (40 - currentFactors.contrast) * 1.5
           if (currentFactors.noise > 80) score -= 5
           
           // Logic phát hiện vật cản (Dựa trên confidence thấp)
           const maxConf = detections.length > 0 ? detections[0].score * 100 : 0
           const isObstructed = maxConf > 0 && maxConf < 60
           setObstructionWarn(isObstructed) // Cập nhật cảnh báo
           
           if (isObstructed) score -= 30 // Trừ điểm nặng nếu bị che

           setFaceAccuracy(Math.max(0, Math.min(100, score)))

           setMetrics({
             faceCount: detections.length,
             confidence: maxConf,
             processingTime: performance.now() - startTime
           })
        }
      } catch (e) { console.error(e) }
    }

    if (isRunningRef.current) requestAnimationFrame(detectLoop)
  }

  // --- 5. CONTROLLER ---
  const toggleSystem = async () => {
    if (isRunning) {
      setIsRunning(false)
      isRunningRef.current = false
      streamRef.current?.getTracks().forEach(t => t.stop())
      if (videoRef.current) videoRef.current.srcObject = null
      audioContextRef.current?.close()
      setStatusText("Hệ thống đã dừng")
    } else {
      if (!isSystemReady) return
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 640, height: 480 }, 
          audio: true 
        })
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play()
            setIsRunning(true)
            isRunningRef.current = true
            drawLoop()
            detectLoop()
          }
        }

        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
        const analyser = audioCtx.createAnalyser()
        const source = audioCtx.createMediaStreamSource(stream)
        source.connect(analyser)
        
        audioContextRef.current = audioCtx
        analyserRef.current = analyser
        dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount)
        streamRef.current = stream
        
        setStatusText("Hệ thống đang giám sát")
      } catch (e) { alert("Không thể kết nối thiết bị ngoại vi") }
    }
  }

  // --- GIAO DIỆN ---
  return (
    <div className="min-h-screen bg-[#0f1115] text-gray-200 p-4 font-sans flex flex-col gap-4">
      
      {/* HEADER GỌN */}
      <div className="flex justify-between items-center px-2">
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <ShieldCheck className="text-blue-500" /> TÁC ĐỘNG MÔI TRƯỜNG & SINH TRẮC HỌC
        </h1>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* CỘT TRÁI: CAMERA */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          <div className="bg-[#1a1d24] rounded-xl border border-[#2a2e36] p-1 flex-1 relative overflow-hidden shadow-2xl flex flex-col min-h-[480px]">
            <div className="px-4 py-2 flex justify-between items-center border-b border-[#2a2e36] bg-[#1a1d24]">
              <div className="flex items-center gap-2">
                <Video size={16} className="text-blue-500" />
                <span className="font-semibold text-sm text-gray-200">Camera</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
                <span className="text-xs text-gray-400 font-mono uppercase">{isRunning ? "ONLINE" : "OFFLINE"}</span>
              </div>
            </div>

            <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden group">
               <video ref={videoRef} muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none" />
               <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-contain" />
               
               {/* Cảnh báo Vật cản */}
               {isRunning && obstructionWarn && (
                 <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-red-500/90 text-white px-4 py-2 rounded shadow-lg flex items-center gap-2 animate-bounce z-30">
                   <AlertTriangle size={20} />
                   <span className="font-bold text-sm">CẢNH BÁO: KHUÔN MẶT BỊ CHE KHUẤT</span>
                 </div>
               )}

               {!isRunning && (
                 <div className="flex flex-col items-center gap-3 opacity-40 absolute z-10 pointer-events-none">
                   <Settings size={48} className="text-gray-500" />
                   <p className="text-gray-500 text-sm font-mono">{statusText}</p>
                 </div>
               )}

               <div className="absolute bottom-4 left-4 flex gap-2 z-20">
                 {!isRunning ? (
                   <button 
                     onClick={toggleSystem} disabled={!isSystemReady}
                     className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md text-sm font-medium transition-all disabled:opacity-50 shadow-lg border border-blue-500/50"
                   >
                     {isSystemReady ? <Play size={16} fill="currentColor" /> : <Activity size={16} className="animate-spin"/>}
                     {isSystemReady ? "Kích hoạt Hệ thống" : "Đang khởi tạo..."}
                   </button>
                 ) : (
                   <button 
                     onClick={toggleSystem}
                     className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded-md text-sm font-medium transition-all shadow-lg border border-red-500/50"
                   >
                     <Square size={16} fill="currentColor" /> Ngắt kết nối
                   </button>
                 )}
               </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 h-24">
            <MetricCard label="Đối tượng phát hiện" value={metrics.faceCount} unit="" color="text-green-400" bg="bg-[#1a1d24]" />
            <MetricCard label="Độ khớp lệnh" value={metrics.confidence.toFixed(1)} unit="%" color="text-blue-400" bg="bg-[#1a1d24]" />
            <MetricCard label="Độ trễ xử lý" value={metrics.processingTime.toFixed(0)} unit="ms" color="text-purple-400" bg="bg-[#1a1d24]" />
          </div>
        </div>

        {/* CỘT PHẢI: THÔNG SỐ */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          <div className="bg-[#1a1d24] rounded-xl border border-[#2a2e36] p-5 flex flex-col gap-5 shadow-lg">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wide flex items-center gap-2 border-b border-[#2a2e36] pb-3">
              <Activity size={16} className="text-yellow-500" /> Chỉ số Môi trường
            </h3>
            
            <div className="space-y-6 pt-2">
              <EnvBar label="Cường độ sáng" value={factors.brightness} color="bg-blue-500" icon={<Sun size={14}/>} />
              <EnvBar label="Độ tương phản" value={factors.contrast} color="bg-cyan-500" icon={<Zap size={14}/>} />
              <EnvBar label="Tạp âm (dB)" value={factors.noise} color="bg-orange-500" icon={<Mic size={14}/>} />
              <EnvBar label="Nhiệt độ (Sim)" value={factors.temperature} color="bg-red-500" max={50} unit="°C" />
              <EnvBar label="Độ ẩm (Sim)" value={factors.humidity} color="bg-indigo-500" unit="%" />
            </div>

            <div className="mt-2 p-3 bg-[#232730] rounded border border-[#2a2e36] flex items-center justify-between">
               <span className="text-xs text-gray-400">Trạng thái:</span>
               <span className={`text-xs font-bold ${
                 obstructionWarn ? "text-red-500 animate-pulse" : 
                 factors.brightness < 20 ? "text-yellow-500" : "text-green-500"
               }`}>
                 {obstructionWarn ? "CẢNH BÁO VẬT CẢN" : 
                  factors.brightness < 20 ? "THIẾU SÁNG" : "ỔN ĐỊNH"}
               </span>
            </div>
          </div>

          <div className="bg-[#1a1d24] rounded-xl border border-[#2a2e36] p-5 flex-1 shadow-lg flex flex-col">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wide mb-4 border-b border-[#2a2e36] pb-3 flex items-center gap-2">
              <ScanFace size={16} className="text-purple-500"/> Hiệu suất Face ID
            </h3>
            
            <div className="flex-1 flex flex-col items-center justify-center">
               <div className="relative w-40 h-40">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" stroke="#2a2e36" strokeWidth="12" fill="transparent" />
                    <circle cx="80" cy="80" r="70" stroke={faceAccuracy > 80 ? "#22c55e" : faceAccuracy > 50 ? "#eab308" : "#ef4444"} strokeWidth="12" fill="transparent"
                      strokeDasharray={440}
                      strokeDashoffset={440 - (440 * faceAccuracy) / 100}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">{faceAccuracy.toFixed(0)}%</span>
                    <span className="text-xs text-gray-500 uppercase mt-1">Độ chính xác</span>
                  </div>
               </div>
            </div>
            
            <div className="mt-4 space-y-2">
               <div className="flex justify-between text-xs">
                 <span className="text-gray-400">Khả năng định danh</span>
                 <span className="text-white font-mono">{faceAccuracy.toFixed(1)}/100</span>
               </div>
               <div className="w-full bg-[#2a2e36] h-1.5 rounded-full overflow-hidden">
                 <div className={`h-full transition-all duration-500 ${faceAccuracy > 80 ? "bg-green-500" : "bg-red-500"}`} style={{ width: `${faceAccuracy}%` }}></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- COMPONENTS ---
const MetricCard = ({ label, value, unit, color, bg }: any) => (
  <div className={`${bg} rounded-xl border border-[#2a2e36] p-4 flex flex-col justify-center items-center shadow-md`}>
    <span className={`text-3xl font-bold ${color}`}>{value}<span className="text-sm text-gray-500 ml-1">{unit}</span></span>
    <span className="text-xs text-gray-400 mt-1 uppercase tracking-wide">{label}</span>
  </div>
)


const EnvBar = ({ label, value, color, icon, max = 100, unit="" }: any) => (
  <div className="group">
    <div className="flex justify-between text-xs mb-1.5 text-gray-400 group-hover:text-gray-200 transition-colors">
      <span className="flex items-center gap-1.5">{icon} {label}</span>
      <span className="font-mono">{value.toFixed(1)}{unit}</span>
    </div>
    <div className="h-1.5 w-full bg-[#2a2e36] rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-200 ease-out`} 
        style={{ width: `${Math.min(100, (value / max) * 100)}%` }} 
      />
    </div>
  </div>
)