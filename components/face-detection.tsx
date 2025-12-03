"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import * as faceapi from "@vladmandic/face-api"

interface DetectionMetrics {
  detections: number
  confidence: number
  faceCount: number
  processingTime: number
}

export function FaceDetection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [modelsLoaded, setModelsLoaded] = useState(false)
  const [metrics, setMetrics] = useState<DetectionMetrics>({
    detections: 0,
    confidence: 0,
    faceCount: 0,
    processingTime: 0,
  })

  // Load face-api models
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/"

      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.load(MODEL_URL),
          faceapi.nets.faceLandmark68Net.load(MODEL_URL),
          faceapi.nets.faceRecognitionNet.load(MODEL_URL),
          faceapi.nets.faceExpressionNet.load(MODEL_URL),
          faceapi.nets.ageGenderNet.load(MODEL_URL),
        ])
        setModelsLoaded(true)
      } catch (error) {
        console.error("Error loading face-api models:", error)
      }
    }

    loadModels()
  }, [])

  const startCamera = async () => {
    if (!modelsLoaded) {
      alert("Models are still loading...")
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsRunning(true)
        detectFaces()
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert("Cannot access camera. Please check permissions.")
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
      setIsRunning(false)
    }
  }

  const detectFaces = async () => {
    if (!videoRef.current || !canvasRef.current || !isRunning) return

    try {
      const startTime = performance.now()

      const detections = await faceapi
        .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceExpressions()
        .withAgeAndGender()

      const endTime = performance.now()
      const processingTime = endTime - startTime

      // Draw detections on canvas
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        detections.forEach((detection) => {
          const box = detection.detection.box
          ctx.strokeStyle = "#00ff00"
          ctx.lineWidth = 2
          ctx.strokeRect(box.x, box.y, box.width, box.height)

          // Draw landmarks
          if (detection.landmarks) {
            ctx.fillStyle = "#00ff00"
            detection.landmarks.positions.forEach((point) => {
              ctx.fillRect(point.x - 2, point.y - 2, 4, 4)
            })
          }
        })
      }

      // Update metrics
      const avgConfidence =
        detections.length > 0 ? detections.reduce((sum, d) => sum + d.detection.score, 0) / detections.length : 0

      setMetrics({
        detections: detections.length,
        confidence: avgConfidence * 100,
        faceCount: detections.length,
        processingTime: Number.parseFloat(processingTime.toFixed(2)),
      })
    } catch (error) {
      console.error("Error detecting faces:", error)
    }

    if (isRunning) {
      requestAnimationFrame(detectFaces)
    }
  }

  return (
    <div className="space-y-6">
      {/* Camera Feed */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Webcam Feed - Nhận diện khuôn mặt thực tế</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative w-full bg-black rounded-lg overflow-hidden aspect-video">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full" />
            <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full" width={640} height={480} />
          </div>

          <div className="flex gap-3">
            <Button
              onClick={startCamera}
              disabled={!modelsLoaded || isRunning}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {isRunning ? "Running..." : "Bắt đầu Camera"}
            </Button>
            <Button
              onClick={stopCamera}
              disabled={!isRunning}
              variant="outline"
              className="border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
            >
              Dừng
            </Button>
            <div className="flex-1 flex items-center justify-end">
              {modelsLoaded ? (
                <span className="text-sm text-accent">Models loaded ✓</span>
              ) : (
                <span className="text-sm text-muted-foreground">Loading models...</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detection Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{metrics.faceCount}</div>
              <p className="text-sm text-muted-foreground mt-2">Khuôn mặt phát hiện</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">{metrics.confidence.toFixed(1)}%</div>
              <p className="text-sm text-muted-foreground mt-2">Độ tin cậy trung bình</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{metrics.processingTime}ms</div>
              <p className="text-sm text-muted-foreground mt-2">Thời gian xử lý</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">{isRunning ? "Hoạt động" : "Chưa bắt đầu"}</div>
              <p className="text-sm text-muted-foreground mt-2">Trạng thái</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
