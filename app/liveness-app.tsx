"use client"

import { useEffect, useRef, useState } from "react"
import Script from "next/script"
import * as faceapi from "@vladmandic/face-api"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

declare global {
  interface Window {
    cv: any
  }
}

type Status = "IDLE" | "RUNNING" | "REAL" | "FAKE"
type Phase = "LOAD_CV" | "POSITION" | "CALIBRATING" | "LIVENESS"
type Challenge = "MOUTH" | "TURN_LEFT" | "TURN_RIGHT"

function dist(a: any, b: any) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function mean(arr: number[]) {
  if (!arr.length) return 0
  return arr.reduce((s, v) => s + v, 0) / arr.length
}

function std(arr: number[]) {
  if (arr.length < 2) return 0
  const m = mean(arr)
  const v = arr.reduce((s, x) => s + (x - m) * (x - m), 0) / (arr.length - 1)
  return Math.sqrt(v)
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}

function pickChallenge() {
  const all: Challenge[] = ["MOUTH", "TURN_LEFT", "TURN_RIGHT"]
  return all[Math.floor(Math.random() * all.length)]
}

function challengeText(c: Challenge) {
  if (c === "MOUTH") return "Thß╗¡ th├ích: ─Éß╗òi khß║⌐u h├¼nh miß╗çng (mß╗ƒ rß╗ôi ─æ├│ng)"
  if (c === "TURN_LEFT") return "Thß╗¡ th├ích: Quay ─æß║ºu sang tr├íi"
  return "Thß╗¡ th├ích: Quay ─æß║ºu sang phß║úi"
}

function computeEAR(eye: any[]) {
  const A = dist(eye[1], eye[5])
  const B = dist(eye[2], eye[4])
  const C = dist(eye[0], eye[3])
  return (A + B) / (2 * C)
}

function computeMAR(mouth: any[]) {
  return (
    dist(mouth[13], mouth[19]) +
    dist(mouth[14], mouth[18]) +
    dist(mouth[15], mouth[17])
  ) / (3 * dist(mouth[12], mouth[16]))
}

function approxYaw(noseTip: any, leftEye: any[], rightEye: any[]) {
  const lc = { x: (leftEye[0].x + leftEye[3].x) / 2, y: (leftEye[0].y + leftEye[3].y) / 2 }
  const rc = { x: (rightEye[0].x + rightEye[3].x) / 2, y: (rightEye[0].y + rightEye[3].y) / 2 }
  const mid = { x: (lc.x + rc.x) / 2, y: (lc.y + rc.y) / 2 }
  const eyeD = Math.max(1e-6, dist(lc, rc))
  return clamp((noseTip.x - mid.x) / eyeD, -1, 1)
}


function analyzeSpoofingOpenCV(cv: any, ctx: CanvasRenderingContext2D, box: any) {
  try {
    if (!cv || !cv.Mat) return 0

    const imgData = ctx.getImageData(box.x, box.y, box.width, box.height)
    const src = cv.matFromImageData(imgData)

    const rgb = new cv.Mat()
    const hsv = new cv.Mat()
    cv.cvtColor(src, rgb, cv.COLOR_RGBA2RGB)
    cv.cvtColor(rgb, hsv, cv.COLOR_RGB2HSV)

    const channels = new cv.MatVector()
    cv.split(hsv, channels)
    const h = channels.get(0)
    const s = channels.get(1)
    const v = channels.get(2)

    let fakeScore = 0

    // A. Brightness bß║Ñt th╞░ß╗¥ng (m├án h├¼nh th╞░ß╗¥ng s├íng ─æß╗üu)
    const meanV = cv.mean(v)[0]
    if (meanV > 190) fakeScore += 0.35

    // B. Glare / ch├íy s├íng
    const maskGlare = new cv.Mat()
    cv.threshold(v, maskGlare, 245, 255, cv.THRESH_BINARY)
    const glareRatio = cv.countNonZero(maskGlare) / (box.width * box.height)
    if (glareRatio > 0.005) fakeScore += 0.45

    // C. Laplacian variance (mß║Ñt chi tiß║┐t tß║ºn sß╗æ cao)
    const gray = new cv.Mat()
    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY)
    const lap = new cv.Mat()
    cv.Laplacian(gray, lap, cv.CV_64F)

    const meanMat = new cv.Mat()
    const stdMat = new cv.Mat()
    cv.meanStdDev(lap, meanMat, stdMat)
    const lapVar = Math.pow(stdMat.data64F[0], 2)
    if (lapVar < 70) fakeScore += 0.20

    // D. Gray std qu├í thß║Ñp (ß║únh phß║│ng/─æß╗üu)
    const meanGray = new cv.Mat()
    const stdGray = new cv.Mat()
    cv.meanStdDev(gray, meanGray, stdGray)
    const gStd = stdGray.data64F[0]
    if (gStd < 35) fakeScore += 0.10

    // E. Saturation bß║Ñt th╞░ß╗¥ng (m├án h├¼nh/ß║únh in c├│ xu h╞░ß╗¢ng b├úo ho├á kh├íc)
    const meanS = cv.mean(s)[0]
    if (meanS > 110 && meanV > 170) fakeScore += 0.10

    // Cleanup
    src.delete()
    rgb.delete()
    hsv.delete()
    channels.delete()
    h.delete()
    s.delete()
    v.delete()
    maskGlare.delete()
    gray.delete()
    lap.delete()
    meanMat.delete()
    stdMat.delete()
    meanGray.delete()
    stdGray.delete()

    return Math.min(1, fakeScore)
  } catch {
    return 0
  }
}

export default function LivenessApp() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const running = useRef(false)
  const cvRef = useRef<any>(null)

  // Spoof smoothing + hysteresis
  const spoofEma = useRef(0)
  const spoofHighFrames = useRef(0)

  // Motion hint smoothing (─æß╗â m╞░ß╗út)
  const motionEyeEma = useRef(0)
  const motionMouthEma = useRef(0)
  const motionLabel = useRef("")
  const motionLastActiveAt = useRef<number | null>(null)

  // Blink robust state
  const blinkClosedFrames = useRef(0)
  const blinkDetectedAt = useRef<number | null>(null)

  const [loadStatus, setLoadStatus] = useState({
    faceApi: false,
    openCv: false,
    error: "",
  })

  const [status, setStatus] = useState<Status>("IDLE")
  const [phase, setPhase] = useState<Phase>("LOAD_CV")
  const [message, setMessage] = useState("─Éang khß╗ƒi tß║ío...")

  const [ear, setEar] = useState(0)
  const [mar, setMar] = useState(0)
  const [spoofScore, setSpoofScore] = useState(0)
  const [moveNote, setMoveNote] = useState("")

  const lastMsg = useRef("")
  const setMessageSafe = (msg: string) => {
    if (lastMsg.current !== msg) {
      lastMsg.current = msg
      setMessage(msg)
    }
  }

  const lastMoveMsg = useRef("")
  const setMoveNoteSafe = (msg: string) => {
    if (lastMoveMsg.current !== msg) {
      lastMoveMsg.current = msg
      setMoveNote(msg)
    }
  }

  const lastProcess = useRef(0)
  const faceInsideSince = useRef<number | null>(null)
  const faceLostSince = useRef<number | null>(null)
  const outOfGuideSince = useRef<number | null>(null)
  const calStartedAt = useRef<number | null>(null)
  const challengeLocked = useRef(false)
  const fastSpoofFrames = useRef(0)
  const stillFaceSince = useRef<number | null>(null)
  const lastCenter = useRef<{ x: number; y: number } | null>(null)
  const lastLandmarks = useRef<{ x: number; y: number }[] | null>(null)
  const relMotionEma = useRef(0)
  const positionSince = useRef<number | null>(null)
  const mouthOpenFrames = useRef(0)
  const mouthCloseFrames = useRef(0)



  const calEar = useRef<number[]>([])
  const calMar = useRef<number[]>([])
  const earMean = useRef(0)
  const earStd = useRef(0)
  const marMean = useRef(0)
  const marStd = useRef(0)

  // Hist windows
  const marHist = useRef<number[]>([])
  const earHist = useRef<number[]>([])
  const centerHist = useRef<any[]>([])
  const yawHist = useRef<number[]>([])

  const lastLiveActionAt = useRef<number | null>(null)

  // Precheck: blink OR mouth-open-close ─æß╗â bß║»t ─æß║ºu
  const precheckDone = useRef(false)
  const preEarWin = useRef<number[]>([])
  const preMarWin = useRef<number[]>([])
  const preBlinkClosed = useRef(false)
  const preMouthOpen = useRef(false)

  const challenge = useRef<Challenge>("MOUTH")
  const challengeSince = useRef<number | null>(null)

  // Replay/static suspicion
  const staticSince = useRef<number | null>(null)

  useEffect(() => {
    const initSystem = async () => {
      try {
        const modelPath = "/models"
        await faceapi.nets.tinyFaceDetector.loadFromUri(modelPath)
        await faceapi.nets.faceLandmark68Net.loadFromUri(modelPath)
        setLoadStatus((prev) => ({ ...prev, faceApi: true }))

        const checkCv = setInterval(() => {
          if (window.cv && window.cv.Mat) {
            cvRef.current = window.cv
            setLoadStatus((prev) => ({ ...prev, openCv: true }))
            clearInterval(checkCv)
          }
        }, 500)
      } catch {
        setLoadStatus((prev) => ({
          ...prev,
          error: "Lß╗ûI: Kh├┤ng t├¼m thß║Ñy file trong public/models. H├úy kiß╗âm tra lß║íi t├¬n file.",
        }))
      }
    }
    initSystem()
  }, [])

  useEffect(() => {
    if (loadStatus.faceApi && loadStatus.openCv) {
      setPhase("POSITION")
      setMessageSafe("Hß╗ç thß╗æng sß║╡n s├áng. Nhß║Ñn Bß║»t ─æß║ºu.")
    }
  }, [loadStatus.faceApi, loadStatus.openCv])

  const stop = () => {
    running.current = false
    setStatus("IDLE")
    setPhase("POSITION")
    setMessageSafe("─É├ú dß╗½ng")
    setMoveNote("")
    const s = videoRef.current?.srcObject as MediaStream
    s?.getTracks().forEach((t) => t.stop())
  }

  const end = (finalStatus: Status, msg: string) => {
    running.current = false
    setStatus(finalStatus)
    setMessageSafe(msg)
    const s = videoRef.current?.srcObject as MediaStream
    s?.getTracks().forEach((t) => t.stop())
  }

  const start = async () => {
    if (!loadStatus.faceApi || !loadStatus.openCv) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }

      running.current = true
      setStatus("RUNNING")
      setPhase("POSITION")
      setMessageSafe("─É╞░a khu├┤n mß║╖t v├áo khung")

      setEar(0)
      setMar(0)
      setSpoofScore(0)
      setMoveNote("")

      spoofEma.current = 0
      spoofHighFrames.current = 0

      motionEyeEma.current = 0
      motionMouthEma.current = 0
      motionLabel.current = ""
      motionLastActiveAt.current = null

      blinkClosedFrames.current = 0
      blinkDetectedAt.current = null

      faceInsideSince.current = null
      faceLostSince.current = null
      lastLiveActionAt.current = null

      outOfGuideSince.current = null
      calStartedAt.current = null
      challengeLocked.current = false
      fastSpoofFrames.current = 0

      stillFaceSince.current = null
      lastCenter.current = null
      lastLandmarks.current = null
      relMotionEma.current = 0
      positionSince.current = null
      mouthOpenFrames.current = 0
      mouthCloseFrames.current = 0

      calEar.current = []
      calMar.current = []
      earMean.current = 0
      earStd.current = 0
      marMean.current = 0
      marStd.current = 0

      marHist.current = []
      earHist.current = []
      centerHist.current = []
      yawHist.current = []

      precheckDone.current = false
      preEarWin.current = []
      preMarWin.current = []
      preBlinkClosed.current = false
      preMouthOpen.current = false

      challenge.current = "MOUTH"
      challengeSince.current = null
      staticSince.current = null

      tick()
    } catch {
      setMessageSafe("Lß╗ùi: Kh├┤ng thß╗â bß║¡t Camera")
    }
  }

  const tick = async () => {
    if (!running.current || !videoRef.current || !canvasRef.current) return
    const now = Date.now()

    if (now - lastProcess.current < 80) {
      requestAnimationFrame(tick)
      return
    }
    lastProcess.current = now

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    canvas.width = video.clientWidth
    canvas.height = video.clientHeight
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    const guide = {
      x: canvas.width * 0.25,
      y: canvas.height * 0.15,
      w: canvas.width * 0.5,
      h: canvas.height * 0.6,
    }
    ctx.strokeStyle = "rgba(255,255,255,0.35)"
    ctx.lineWidth = 2
    ctx.strokeRect(guide.x, guide.y, guide.w, guide.h)

    const det = await faceapi
      .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 }))
      .withFaceLandmarks()

    if (!det) {
      if (!faceLostSince.current) faceLostSince.current = now

      if (phase === "LIVENESS") {
        if (now - (faceLostSince.current || now) > 2000) {
          end("FAKE", "Mß║Ñt khu├┤n mß║╖t qu├í l├óu. Vui l├▓ng thß╗¡ lß║íi.")
          return
        }
        setMessageSafe("Mß║Ñt khu├┤n mß║╖t tß║ím thß╗¥i, ─æ╞░a mß║╖t lß║íi v├áo khung")
        requestAnimationFrame(tick)
        return
      }

      if (now - (faceLostSince.current || now) > 1000) {
        setPhase("POSITION")
        precheckDone.current = false
        setMessageSafe("Kh├┤ng t├¼m thß║Ñy khu├┤n mß║╖t")
      }
      requestAnimationFrame(tick)
      return
    }

    faceLostSince.current = null
    const { box } = faceapi.resizeResults(det, { width: canvas.width, height: canvas.height }).detection

    const cx = box.x + box.width / 2
    const cy = box.y + box.height / 2
    const inside =
      cx > guide.x + guide.w * 0.1 &&
      cx < guide.x + guide.w * 0.9 &&
      cy > guide.y + guide.h * 0.1 &&
      cy < guide.y + guide.h * 0.9

    ctx.strokeStyle = inside ? "#00ff00" : "#ff0000"
    ctx.lineWidth = 3
    ctx.strokeRect(box.x, box.y, box.width, box.height)

    if (!inside) {
      if (!outOfGuideSince.current) outOfGuideSince.current = now

      if (phase === "CALIBRATING" || phase === "LIVENESS") {
        if (now - (outOfGuideSince.current || now) > 1500) {
          end("FAKE", "Khu├┤n mß║╖t ra khß╗Åi khung qu├í l├óu. Vui l├▓ng thß╗¡ lß║íi.")
          return
        }
        setMessageSafe("Giß╗» khu├┤n mß║╖t trong khung")
        requestAnimationFrame(tick)
        return
      }

      setMessageSafe("─É╞░a mß║╖t v├áo giß╗»a khung")
      faceInsideSince.current = null
      requestAnimationFrame(tick)
      return
    }
    outOfGuideSince.current = null

    if (!faceInsideSince.current) faceInsideSince.current = now
    const stable = now - faceInsideSince.current > 500
    if (phase === "POSITION" && stable && !positionSince.current) positionSince.current = now


    // --- Anti-spoof (OpenCV) + smoothing ---
    let spoofRaw = 0
    if (stable && loadStatus.openCv) spoofRaw = analyzeSpoofingOpenCV(cvRef.current, ctx, box)

    // FAST SPOOF: nß║┐u spoofRaw rß║Ñt cao (ß║únh/m├án h├¼nh r├╡ r├áng) th├¼ chß║╖n cß╗▒c nhanh
    if (spoofRaw > 0.85) fastSpoofFrames.current += 1
    else fastSpoofFrames.current = Math.max(0, fastSpoofFrames.current - 1)

    // 2 frame li├¬n tiß║┐p (~160ms) l├á ─æß╗º ─æß╗â chß║╖n
    if (fastSpoofFrames.current >= 2) {
      end("FAKE", "Ph├ít hiß╗çn giß║ú mß║ío (ß║únh/m├án h├¼nh) - FAST")
      return
    }

    const spoofAlpha = 0.30
    spoofEma.current = spoofAlpha * spoofRaw + (1 - spoofAlpha) * spoofEma.current
    const spoof = clamp(spoofEma.current, 0, 1)
    setSpoofScore(spoof)

    const HARD_THR = 0.78
    if (spoof > HARD_THR) spoofHighFrames.current += 1
    else spoofHighFrames.current = Math.max(0, spoofHighFrames.current - 1)

    // Chß║╖n m╞░ß╗út: y├¬u cß║ºu li├¬n tiß║┐p nhiß╗üu frame
    if (spoofHighFrames.current >= 7) {
      end("FAKE", "Ph├ít hiß╗çn giß║ú mß║ío: Nghi ngß╗¥ m├án h├¼nh/ß║únh")
      return
    }

    // --- Feature extraction ---
    const lEye = det.landmarks.getLeftEye()
    const rEye = det.landmarks.getRightEye()
    const mouth = det.landmarks.getMouth()
    const nose = det.landmarks.getNose()

    const noseTip = nose[3] || nose[Math.floor(nose.length / 2)]
    const yaw = approxYaw(noseTip, lEye, rEye)

    const e = (computeEAR(lEye) + computeEAR(rEye)) / 2
    const m = computeMAR(mouth)

    setEar(e)
    setMar(m)
    // --- Kiß╗âm tra "khu├┤n mß║╖t trong khung xanh" c├│ cß╗¡ ─æß╗Öng thß║¡t hay kh├┤ng ---
    // Mß╗Ñc ti├¬u: nß║┐u chß╗ë l├á ß║únh t─⌐nh (d├╣ ─æiß╗çn thoß║íi c├│ rung/di chuyß╗ân nhß║╣) th├¼ landmark t╞░╞íng ─æß╗æi quanh t├óm mß║╖t gß║ºn nh╞░ kh├┤ng ─æß╗òi.
    // Ta ─æo "chuyß╗ân ─æß╗Öng t╞░╞íng ─æß╗æi" = ─æß╗Ö lß╗çch trung b├¼nh cß╗ºa (landmark - center) giß╗»a 2 frame, chuß║⌐n ho├í theo k├¡ch th╞░ß╗¢c mß║╖t.

    const lm = det.landmarks.positions.map((p: any) => ({ x: p.x, y: p.y }))
    const center = { x: cx, y: cy }

    if (lastCenter.current && lastLandmarks.current && lastLandmarks.current.length === lm.length) {
      const prevC = lastCenter.current
      const prevL = lastLandmarks.current

      let sum = 0
      for (let i = 0; i < lm.length; i++) {
        const dx = (lm[i].x - center.x) - (prevL[i].x - prevC.x)
        const dy = (lm[i].y - center.y) - (prevL[i].y - prevC.y)
        sum += Math.hypot(dx, dy)
      }

      // chuß║⌐n ho├í theo chiß╗üu rß╗Öng mß║╖t ─æß╗â ─æß╗Öc lß║¡p khoß║úng c├ích camera
      const relMotion = (sum / lm.length) / Math.max(1, box.width)

      const relAlpha = 0.25
      relMotionEma.current = relAlpha * relMotion + (1 - relAlpha) * relMotionEma.current

      // ng╞░ß╗íng: c├áng nhß╗Å c├áng "─æß╗⌐ng h├¼nh"
      const STILL_ON = 0.0023
      const STILL_OFF = 0.0032

      
      // Bß╗ò sung: nß║┐u EAR/MAR/yaw gß║ºn nh╞░ kh├┤ng ─æß╗òi trong thß╗¥i gian d├ái => ─æß╗⌐ng h├¼nh
      const earAmpWin = earHist.current.length > 6 ? Math.max(...earHist.current) - Math.min(...earHist.current) : 0
      const marAmpWin = marHist.current.length > 6 ? Math.max(...marHist.current) - Math.min(...marHist.current) : 0
      const yawSpanWin = yawHist.current.length > 6 ? Math.max(...yawHist.current) - Math.min(...yawHist.current) : 0
      const bioStill = earAmpWin < 0.010 && marAmpWin < 0.020 && yawSpanWin < 0.050
const isStill = bioStill || (relMotionEma.current < (stillFaceSince.current ? STILL_OFF : STILL_ON))

      if (isStill) {
        if (!stillFaceSince.current) stillFaceSince.current = now
      } else {
        stillFaceSince.current = null
      }

      // Cß║únh b├ío v├á chß║╖n: nß║┐u giß╗» c├╣ng 1 khu├┤n gß║ºn nh╞░ bß║Ñt ─æß╗Öng qu├í l├óu th├¼ coi l├á nghi ß║únh t─⌐nh / replay
      if (stable && stillFaceSince.current) {
        const dt = now - stillFaceSince.current

        // chß╗ë cß║únh b├ío trong UI tr╞░ß╗¢c
        if (dt > 1500 && dt <= 3500) {
          // kh├┤ng ─æß╗òi phase ─æß╗â tr├ính "nhß║úy", chß╗ë nhß║»c
          setMessageSafe("Cß║únh b├ío: Khu├┤n mß║╖t trong khung kh├┤ng cß╗¡ ─æß╗Öng (mß║»t/miß╗çng). Vui l├▓ng ─æß╗òi khß║⌐u h├¼nh.")
        }

        // chß║╖n sß╗¢m nß║┐u k├⌐o d├ái (─æß║╖c biß╗çt khi spoof ─æ├ú cao)
        if ((dt > 3500 && spoof > 0.35) || dt > 7000) {
          end("FAKE", "Ph├ít hiß╗çn giß║ú mß║ío: Khu├┤n mß║╖t trong khung ─æß╗⌐ng y├¬n qu├í l├óu")
          return
        }
      }
    }

    lastCenter.current = center
    lastLandmarks.current = lm


    earHist.current.push(e)
    if (earHist.current.length > 18) earHist.current.shift()

    marHist.current.push(m)
    if (marHist.current.length > 18) marHist.current.shift()

    centerHist.current.push({ x: cx, y: cy })
    if (centerHist.current.length > 12) centerHist.current.shift()

    yawHist.current.push(yaw)
    if (yawHist.current.length > 12) yawHist.current.shift()

    const earAmp =
      earHist.current.length > 6 ? Math.max(...earHist.current) - Math.min(...earHist.current) : 0
    const marAmp =
      marHist.current.length > 6 ? Math.max(...marHist.current) - Math.min(...marHist.current) : 0

    const faceMove =
      centerHist.current.length > 5
        ? Math.hypot(
            centerHist.current.at(-1)!.x - centerHist.current[0].x,
            centerHist.current.at(-1)!.y - centerHist.current[0].y
          )
        : 0

    // --- Motion note (m╞░ß╗út) bß║▒ng EMA + hysteresis ---
    // EMA tr├¬n amplitude ─æß╗â tr├ính nhß║úy d├▓ng
    const motionAlpha = 0.22
    motionEyeEma.current = motionAlpha * earAmp + (1 - motionAlpha) * motionEyeEma.current
    motionMouthEma.current = motionAlpha * marAmp + (1 - motionAlpha) * motionMouthEma.current

    const EYE_ON = 0.022
    const EYE_OFF = 0.015
    const MOUTH_ON = 0.040
    const MOUTH_OFF = 0.028

    const eyeActive = motionEyeEma.current > (motionLabel.current.includes("mß║»t") ? EYE_OFF : EYE_ON)
    const mouthActive = motionMouthEma.current > (motionLabel.current.includes("miß╗çng") ? MOUTH_OFF : MOUTH_ON)

    let nextLabel = ""
    if (eyeActive) nextLabel = "mß║»t"
    if (mouthActive) nextLabel = nextLabel ? "mß║»t + miß╗çng" : "miß╗çng"

    if (nextLabel) {
      motionLastActiveAt.current = now
      motionLabel.current = nextLabel
      setMoveNoteSafe(`Ph├ít hiß╗çn chuyß╗ân ─æß╗Öng: ${nextLabel}`)
    } else {
      // Giß╗» note th├¬m 700ms sau lß║ºn active cuß╗æi ─æß╗â m╞░ß╗út
      if (motionLastActiveAt.current && now - motionLastActiveAt.current > 700) {
        motionLabel.current = ""
        motionLastActiveAt.current = null
        setMoveNoteSafe("")
      }
    }

    // --- POSITION phase: cho ph├⌐p blink OR mouth-open-close ---
    if (phase === "POSITION") {
      if (!stable) {
        setMessageSafe("Giß╗» y├¬n khu├┤n mß║╖t...")
        requestAnimationFrame(tick)
        return
      }

      preEarWin.current.push(e)
      if (preEarWin.current.length > 12) preEarWin.current.shift()

      preMarWin.current.push(m)
      if (preMarWin.current.length > 12) preMarWin.current.shift()

      const earBase = mean(preEarWin.current)
      const marBase = mean(preMarWin.current)

      // Mouth open-close (debounce: phß║úi giß╗» mß╗ƒ/─æ├│ng v├ái frame ─æß╗â tr├ính noise)
      const mouthOpenThr = Math.max(marBase * 1.28, marBase + 0.06)
      const mouthCloseThr = Math.max(marBase * 1.12, marBase + 0.03)

      if (m > mouthOpenThr) {
        mouthOpenFrames.current += 1
        mouthCloseFrames.current = 0
      } else if (m < mouthCloseThr) {
        mouthCloseFrames.current += 1
        mouthOpenFrames.current = 0
      } else {
        // v├╣ng trung t├¡nh
        mouthOpenFrames.current = Math.max(0, mouthOpenFrames.current - 1)
        mouthCloseFrames.current = Math.max(0, mouthCloseFrames.current - 1)
      }

      // y├¬u cß║ºu: mß╗ƒ >=2 frame rß╗ôi ─æ├│ng >=2 frame
      if (!preMouthOpen.current && mouthOpenFrames.current >= 2) preMouthOpen.current = true
      if (preMouthOpen.current && mouthCloseFrames.current >= 2) {
        precheckDone.current = true
        preMouthOpen.current = false
        mouthOpenFrames.current = 0
        mouthCloseFrames.current = 0
      }
// Nß║┐u kh├┤ng c├│ h├ánh vi sß╗æng trong POSITION qu├í l├óu => coi l├á ß║únh t─⌐nh / replay
      if (positionSince.current && now - positionSince.current > 6000) {
        end("FAKE", "Kh├┤ng c├│ chuyß╗ân ─æß╗Öng nghi ß║únh t─⌐nh/m├án h├¼nh")
        return
      }

      if (!precheckDone.current) {
        setMessageSafe("Mß╗ƒ miß╗çng rß╗ôi ─æ├│ng lß║íi ─æß╗â bß║»t ─æß║ºu")
      } else {
        setPhase("CALIBRATING")
        setMessageSafe("─Éang hiß╗çu chuß║⌐n...")
        calStartedAt.current = null
        calEar.current = []
        calMar.current = []
      }

      requestAnimationFrame(tick)
      return
    }

    // --- CALIBRATING phase ---
    if (phase === "CALIBRATING") {
      if (!calStartedAt.current) calStartedAt.current = now

      calEar.current.push(e)
      calMar.current.push(m)

      const MIN_SAMPLES = 12
      const MIN_TIME_MS = 900

      if (calEar.current.length < MIN_SAMPLES && now - (calStartedAt.current || now) < MIN_TIME_MS) {
        requestAnimationFrame(tick)
        return
      }

      earMean.current = mean(calEar.current)
      earStd.current = std(calEar.current)
      marMean.current = mean(calMar.current)
      marStd.current = std(calMar.current)

      staticSince.current = null
      blinkClosedFrames.current = 0
      blinkDetectedAt.current = null
      lastLiveActionAt.current = null

      // Kh├│a thß╗¡ th├ích: chß╗ë pick 1 lß║ºn / session ─æß╗â tr├ính "nhß║úy"
      if (!challengeLocked.current) {
        const c = pickChallenge()
        challenge.current = c
        challengeLocked.current = true
        challengeSince.current = now
      }

      setPhase("LIVENESS")
      setMessageSafe(challengeText(challenge.current))

      requestAnimationFrame(tick)
      return
    }

    // --- LIVENESS phase ---
    // Robust blink detection (closed >= 2 frames, rß╗ôi mß╗ƒ lß║íi)
    const earThr = Math.max(0.1, earMean.current - 2.2 * earStd.current)
    if (e < earThr) blinkClosedFrames.current += 1
    else {
      if (blinkClosedFrames.current >= 2) {
        blinkDetectedAt.current = now
        lastLiveActionAt.current = now
      }
      blinkClosedFrames.current = 0
    }

    // Mouth movement (╞░u ti├¬n khß║⌐u h├¼nh)
    const lipMove = marAmp > Math.max(0.05, 3 * marStd.current)
    if (lipMove) lastLiveActionAt.current = now

    // Head movement
    const yawSpan = yawHist.current.length > 6 ? Math.max(...yawHist.current) - Math.min(...yawHist.current) : 0
    const headTurn = yawSpan > 0.12 || Math.abs(yaw) > 0.18
    if (headTurn) lastLiveActionAt.current = now

    // Temporal replay/static suspicion (m╞░ß╗út, tr├ính false positive)
    const hm =
      centerHist.current.length > 5
        ? Math.hypot(
            centerHist.current.at(-1)!.x - centerHist.current[0].x,
            centerHist.current.at(-1)!.y - centerHist.current[0].y
          )
        : 0

    const earStdWin = std(earHist.current)
    const marStdWin = std(marHist.current)
    const tooStatic = hm < 1.2 && earStdWin < 0.0032 && marStdWin < 0.0042

    if (tooStatic && spoof > 0.35) {
      if (!staticSince.current) staticSince.current = now
    } else {
      staticSince.current = null
    }

    if (staticSince.current && now - staticSince.current > 1700) {
      end("FAKE", "Nghi ngß╗¥ ß║únh/video ph├ít lß║íi")
      return
    }

    const c = challenge.current
    const turnLeftOk = yaw < -0.18
    const turnRightOk = yaw > 0.18
    const smileOk = lipMove // ─æß╗òi khß║⌐u h├¼nh
    const blinkOk = blinkDetectedAt.current !== null && (now - blinkDetectedAt.current < 3000)

    const satisfied =
      (c === "MOUTH" && !!blinkOk) ||
      (c === "MOUTH" && !!smileOk) ||
      (c === "TURN_LEFT" && turnLeftOk) ||
      (c === "TURN_RIGHT" && turnRightOk)

    // Cß║ºn c├│ mß╗Öt ch├║t motion ─æß╗â tr├ính ─æß╗⌐ng h├¼nh
    const hasSomeMotion = hm > 1.8 || Math.abs(yaw) > 0.08 || earAmp > 0.02 || marAmp > 0.03

    if (satisfied && hasSomeMotion) {
      if (spoof > 0.50) setMessageSafe("Cß║únh b├ío: Nghi ngß╗¥ m├án h├¼nh/ß║únh (├ính s├íng/texture)")
      else {
        end("REAL", "X├íc thß╗▒c th├ánh c├┤ng (REAL)")
        return
      }
    }

    // Timeout challenge
    if (!challengeSince.current) challengeSince.current = now
    if (now - (challengeSince.current || now) > 7000) {
      end("FAKE", "Hß║┐t giß╗¥: Kh├┤ng ho├án th├ánh thß╗¡ th├ích")
      return
    }

    requestAnimationFrame(tick)
  }

  const isReady = loadStatus.faceApi && loadStatus.openCv

  const statusConfig = {
    IDLE: { color: "text-slate-400", bg: "bg-slate-800/60", label: "Chờ" },
    RUNNING: { color: "text-blue-400", bg: "bg-blue-950/60", label: "Đang chạy" },
    REAL: { color: "text-emerald-400", bg: "bg-emerald-950/60", label: "Xác thực thành công" },
    FAKE: { color: "text-red-400", bg: "bg-red-950/60", label: "Phát hiện giả mạo" },
  }
  const sc = statusConfig[status]

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4 gap-6"
      style={{ backgroundImage: "radial-gradient(ellipse 80% 60% at 50% -10%, #1a1a3e 0%, transparent 70%)" }}>
      <Script src="https://cdn.jsdelivr.net/npm/opencv.js@1.2.1/opencv.min.js" strategy="lazyOnload" />

      {/* Header */}
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="text-2xl">🧬</span>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            Nhận diện sinh trắc học
          </h1>
        </div>
        <p className="text-sm text-slate-400">Hệ thống xác thực khuôn mặt thời gian thực · Anti-spoofing · Liveness Detection</p>
      </div>

      {/* Main card */}
      <div className="w-full max-w-2xl rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm shadow-2xl overflow-hidden"
        style={{ boxShadow: "0 0 60px rgba(99,102,241,0.08)" }}>

        {/* Status bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/6 bg-black/20">
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${
              status === "REAL" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" :
              status === "FAKE" ? "border-red-500/40 bg-red-500/10 text-red-400" :
              status === "RUNNING" ? "border-blue-500/40 bg-blue-500/10 text-blue-400" :
              "border-slate-600/40 bg-slate-700/30 text-slate-400"
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                status === "RUNNING" ? "bg-blue-400 animate-pulse" :
                status === "REAL" ? "bg-emerald-400" :
                status === "FAKE" ? "bg-red-400" : "bg-slate-500"
              }`} />
              {sc.label}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className={`flex items-center gap-1 ${loadStatus.faceApi ? "text-emerald-400" : "text-amber-400"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${loadStatus.faceApi ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
              FaceAPI
            </span>
            <span className={`flex items-center gap-1 ${loadStatus.openCv ? "text-emerald-400" : "text-amber-400"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${loadStatus.openCv ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
              OpenCV
            </span>
          </div>
        </div>

        {/* Error */}
        {loadStatus.error && (
          <div className="mx-5 mt-4 p-3 rounded-xl border border-red-500/30 bg-red-500/8 text-red-300 text-sm">
            ⚠️ {loadStatus.error}
          </div>
        )}

        {/* Video */}
        <div className="relative aspect-video bg-black/60 mx-5 mt-4 rounded-xl overflow-hidden border border-white/6">
          <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover scale-x-[-1]" playsInline muted />
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full scale-x-[-1]" />

          {/* Overlay khi chưa chạy */}
          {status === "IDLE" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 gap-2">
              <div className="text-4xl opacity-60">📷</div>
              <p className="text-sm text-slate-400">Camera chưa bật</p>
            </div>
          )}

          {/* Metrics overlay */}
          {status === "RUNNING" && (
            <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg text-[11px] font-mono space-y-0.5 border border-white/8">
              <div className="text-slate-300">EAR <span className="text-white font-semibold">{ear.toFixed(3)}</span> &nbsp; MAR <span className="text-white font-semibold">{mar.toFixed(3)}</span></div>
              <div className={spoofScore > 0.5 ? "text-red-400 font-bold" : spoofScore > 0.3 ? "text-amber-400" : "text-emerald-400"}>
                Spoof: {(spoofScore * 100).toFixed(0)}%
                <span className="ml-1 opacity-60">
                  {"█".repeat(Math.round(spoofScore * 8))}{"░".repeat(8 - Math.round(spoofScore * 8))}
                </span>
              </div>
              {moveNote && <div className="text-blue-300">{moveNote}</div>}
            </div>
          )}

          {/* Kết quả REAL */}
          {status === "REAL" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-emerald-950/70 backdrop-blur-sm gap-3">
              <div className="text-6xl">✅</div>
              <p className="text-lg font-bold text-emerald-300">Xác thực thành công!</p>
              <p className="text-sm text-emerald-400/80">Đây là người thật</p>
            </div>
          )}

          {/* Kết quả FAKE */}
          {status === "FAKE" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-950/70 backdrop-blur-sm gap-3">
              <div className="text-6xl">🚫</div>
              <p className="text-lg font-bold text-red-300">Phát hiện giả mạo!</p>
              <p className="text-sm text-red-400/80 text-center px-6">{message}</p>
            </div>
          )}
        </div>

        {/* Message */}
        <div className="px-5 py-3">
          <div className={`text-center text-sm font-medium min-h-[22px] transition-all ${
            status === "FAKE" ? "text-red-400" :
            status === "REAL" ? "text-emerald-400" :
            "text-blue-300"
          }`}>
            {status !== "REAL" && status !== "FAKE" ? message : ""}
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 pb-5 flex gap-3">
          {status !== "RUNNING" ? (
            <button
              onClick={start}
              disabled={!isReady}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: isReady
                  ? "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)"
                  : "#374151",
                boxShadow: isReady ? "0 0 20px rgba(99,102,241,0.3)" : "none",
              }}
            >
              {!isReady ? "⏳ Đang tải tài nguyên AI..." : "▶ Bắt đầu xác thực"}
            </button>
          ) : (
            <button
              onClick={stop}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-red-600/80 hover:bg-red-600 transition-all border border-red-500/40"
            >
              ⏹ Dừng lại
            </button>
          )}

          {(status === "REAL" || status === "FAKE") && (
            <button
              onClick={start}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/6 hover:bg-white/10 transition-all border border-white/10"
            >
              🔄 Thử lại
            </button>
          )}
        </div>
      </div>

      {/* Footer note */}
      <p className="text-xs text-slate-600 text-center max-w-md">
        Xử lý hoàn toàn trên thiết bị · Không upload ảnh · Không lưu dữ liệu
      </p>
    </div>
  )
}
