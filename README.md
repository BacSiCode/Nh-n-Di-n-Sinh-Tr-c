# Hệ thống Nhận diện Sinh trắc học Khuôn mặt

Dự án thực hiện nhận diện khuôn mặt theo thời gian thực trực tiếp trên trình duyệt — không cần backend, không upload ảnh lên server. Toàn bộ quá trình xử lý diễn ra hoàn toàn phía client.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/lenguyenhongphuc999-gmailcoms-projects/v0-environmental-factors-biometrics)

---

## Tính năng chính

- **Phát hiện khuôn mặt thời gian thực** qua webcam, dùng TinyFaceDetector + FaceLandmark68Net từ `@vladmandic/face-api`
- **Chống giả mạo (Anti-spoofing)** bằng phân tích OpenCV.js:
  - Phát hiện màn hình/ảnh in qua độ sáng bất thường, glare, Laplacian variance, độ bão hoà
  - Theo dõi chuyển động tương đối của landmark để phát hiện ảnh tĩnh / video phát lại
- **Liveness detection** với 3 loại thử thách ngẫu nhiên: mở miệng, quay đầu trái, quay đầu phải
- **Hiệu chuẩn cá nhân hoá** — hệ thống tự đo EAR/MAR baseline của từng người thay vì dùng ngưỡng cứng
- **Phân tích ảnh hưởng môi trường** — mô phỏng tác động của ánh sáng, nhiệt độ, độ ẩm, tiếng ồn lên độ chính xác nhận diện

---

## Cách hoạt động

Luồng xử lý khi người dùng bấm "Bắt đầu định danh":

```
Camera → Phát hiện khuôn mặt (face-api) → Anti-spoof (OpenCV)
       → Hiệu chuẩn EAR/MAR baseline → Thử thách liveness
       → Kết quả: REAL hoặc FAKE
```

**Giai đoạn POSITION** — người dùng phải mở miệng rồi đóng lại để xác nhận đang có người thật trước mặt camera.

**Giai đoạn CALIBRATING** — thu thập ~12 frame để đo EAR/MAR baseline cá nhân, tránh false positive với người có đặc điểm khuôn mặt khác nhau.

**Giai đoạn LIVENESS** — đưa ra thử thách ngẫu nhiên. Hệ thống đồng thời theo dõi spoof score liên tục; nếu phát hiện ảnh/màn hình thì kết thúc ngay lập tức thay vì chờ hết thử thách.

---

## Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | Tailwind CSS + Radix UI |
| Nhận diện khuôn mặt | `@vladmandic/face-api` (TinyFaceDetector) |
| Phân tích ảnh | OpenCV.js (CDN, lazy load) |
| Charts | Recharts |
| Deploy | Vercel |

---

## Chạy local

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`. Cần cấp quyền camera khi trình duyệt yêu cầu.

> **Lưu ý:** Các file model của face-api phải nằm trong thư mục `public/models/`. Nếu thiếu, hệ thống sẽ báo lỗi ngay khi khởi động.

---

## Tác giả

**Lê Nguyễn Hồng Phúc**