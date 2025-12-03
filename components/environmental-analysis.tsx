"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

interface EnvironmentalFactors {
  lighting: number
  temperature: number
  humidity: number
  noise: number
}

export function EnvironmentalAnalysis() {
  const [factors, setFactors] = useState<EnvironmentalFactors>({
    lighting: 400,
    temperature: 25,
    humidity: 55,
    noise: 50,
  })

  // Simulate environmental impact on accuracy for different biometric systems
  const calculateAccuracy = () => {
    const lightingScore = Math.max(0, 100 - Math.abs(factors.lighting - 400) / 4)
    const tempScore = Math.max(0, 100 - Math.abs(factors.temperature - 25) * 2)
    const humidityScore = Math.max(0, 100 - Math.abs(factors.humidity - 55) / 0.5)
    const noiseScore = Math.max(0, 100 - factors.noise / 0.6)

    const avgScore = (lightingScore + tempScore + humidityScore + noiseScore) / 4

    return {
      face: Math.min(98, 95 * (avgScore / 100)),
      fingerprint: Math.min(98, 93 * (humidityScore / 100)),
      iris: Math.min(98, 96 * (lightingScore / 100)),
    }
  }

  const accuracy = calculateAccuracy()

  // Data for impact analysis chart
  const impactData = [
    { condition: "Rất xấu", face: 60, fingerprint: 50, iris: 55 },
    { condition: "Xấu", face: 75, fingerprint: 65, iris: 70 },
    { condition: "Trung bình", face: 85, fingerprint: 78, iris: 83 },
    { condition: "Tốt", face: 92, fingerprint: 88, iris: 91 },
    { condition: "Tối ưu", face: 98, fingerprint: 95, iris: 97 },
  ]

  const radarData = [
    { factor: "Ánh sáng", value: Math.min(100, (factors.lighting / 500) * 100) },
    { factor: "Nhiệt độ", value: Math.min(100, (factors.temperature / 35) * 100) },
    { factor: "Độ ẩm", value: Math.min(100, (factors.humidity / 100) * 100) },
    { factor: "Tiếng ồn", value: Math.min(100, 100 - (factors.noise / 100) * 100) },
  ]

  const handleChange = (factor: keyof EnvironmentalFactors, value: number) => {
    setFactors((prev) => ({ ...prev, [factor]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Điều chỉnh các yếu tố môi trường</CardTitle>
          <CardDescription>Kéo thanh trượt để mô phỏng các điều kiện khác nhau</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Ánh sáng: {factors.lighting} lux</label>
              <input
                type="range"
                min="50"
                max="500"
                value={factors.lighting}
                onChange={(e) => handleChange("lighting", Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground">Lý tưởng: 300-500 lux</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Nhiệt độ: {factors.temperature}°C</label>
              <input
                type="range"
                min="5"
                max="45"
                value={factors.temperature}
                onChange={(e) => handleChange("temperature", Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground">Lý tưởng: 15-35°C</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Độ ẩm: {factors.humidity}%</label>
              <input
                type="range"
                min="10"
                max="100"
                value={factors.humidity}
                onChange={(e) => handleChange("humidity", Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground">Lý tưởng: 40-60%</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Tiếng ồn: {factors.noise} dB</label>
              <input
                type="range"
                min="20"
                max="100"
                value={factors.noise}
                onChange={(e) => handleChange("noise", Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground">Lý tưởng: &lt;60 dB</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setFactors({ lighting: 400, temperature: 25, humidity: 55, noise: 50 })}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Điều kiện tối ưu
            </Button>
            <Button
              onClick={() => setFactors({ lighting: 150, temperature: 35, humidity: 20, noise: 90 })}
              variant="outline"
              className="border-destructive text-destructive hover:bg-destructive/10"
            >
              Điều kiện xấu
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Accuracy Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg">Nhận diện khuôn mặt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-primary">{accuracy.face.toFixed(1)}%</div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-gradient-to-r from-accent to-primary h-2 rounded-full"
                style={{ width: `${accuracy.face}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">Độ nhạy cảm chính: Ánh sáng (rất quan trọng)</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg">Nhận diện vân tay</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-primary">{accuracy.fingerprint.toFixed(1)}%</div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-gradient-to-r from-accent to-primary h-2 rounded-full"
                style={{ width: `${accuracy.fingerprint}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">Độ nhạy cảm chính: Độ ẩm (rất quan trọng)</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg">Nhận diện mống mắt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-primary">{accuracy.iris.toFixed(1)}%</div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-gradient-to-r from-accent to-primary h-2 rounded-full"
                style={{ width: `${accuracy.iris}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">Độ nhạy cảm chính: Ánh sáng (cực kỳ quan trọng)</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Tác động của các yếu tố lên độ chính xác</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="condition" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: "var(--color-card)" }} />
                <Legend />
                <Line type="monotone" dataKey="face" stroke="var(--color-chart-1)" strokeWidth={2} name="Khuôn mặt" />
                <Line
                  type="monotone"
                  dataKey="fingerprint"
                  stroke="var(--color-chart-2)"
                  strokeWidth={2}
                  name="Vân tay"
                />
                <Line type="monotone" dataKey="iris" stroke="var(--color-chart-3)" strokeWidth={2} name="Mống mắt" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Đánh giá các yếu tố hiện tại</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="factor" stroke="var(--color-muted-foreground)" />
                <PolarRadiusAxis stroke="var(--color-border)" />
                <Radar
                  name="Mức độ tối ưu"
                  dataKey="value"
                  stroke="var(--color-primary)"
                  fill="var(--color-primary)"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* System Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="text-base">Nhận diện khuôn mặt</CardTitle>
            <CardDescription>Face Recognition System</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <h4 className="font-semibold text-accent mb-2">Yếu tố ảnh hưởng chính:</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Ánh sáng (rất quan trọng)</li>
                <li>• Độ ẩm (ảnh hưởng đến độ rõ)</li>
                <li>• Nhiệt độ (ảnh hưởng đến sensor)</li>
                <li>• Tiếng ồn (ảnh hưởng đến mic)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="text-base">Khuyến nghị tối ưu</CardTitle>
            <CardDescription>Best Practices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="space-y-2">
              <p className="text-muted-foreground">
                <span className="font-semibold text-accent">Ánh sáng:</span> 300-500 lux, tránh backlight
              </p>
              <p className="text-muted-foreground">
                <span className="font-semibold text-accent">Nhiệt độ:</span> 15-35°C để cảm biến hoạt động tốt
              </p>
              <p className="text-muted-foreground">
                <span className="font-semibold text-accent">Độ ẩm:</span> 40-60% để tránh độ mở rộng vật liệu
              </p>
              <p className="text-muted-foreground">
                <span className="font-semibold text-accent">Tiếng ồn:</span> &lt;60 dB để đảm bảo chất lượng âm thanh
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
