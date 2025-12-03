"""
Phân tích ảnh hưởng của các yếu tố môi trường lên độ chính xác 
của hệ thống sinh trắc học (Biometric Systems)

Các yếu tố được phân tích:
- Độ sáng (Illumination)
- Nhiệt độ (Temperature)
- Độ ẩm (Humidity)
- Tiếng ồn (Noise)
- Độ mờ của hình ảnh (Blur/Motion)
"""

import numpy as np
import matplotlib.pyplot as plt
from datetime import datetime
import json

# Thiết lập random seed cho tái tạo kết quả
np.random.seed(42)

class BiometricEnvironmentalAnalysis:
    """Lớp phân tích ảnh hưởng của môi trường lên hệ thống sinh trắc học"""
    
    def __init__(self):
        self.results = {}
        self.factors = {
            'illumination': 'Độ sáng (lux)',
            'temperature': 'Nhiệt độ (°C)',
            'humidity': 'Độ ẩm (%)',
            'noise': 'Tiếng ồn (dB)',
            'blur': 'Độ mờ (%)'
        }
    
    def simulate_illumination_impact(self):
        """
        Mô phỏng ảnh hưởng của độ sáng lên hệ thống nhận dạng khuôn mặt
        - Quá tối: Độ chính xác giảm do thiếu thông tin
        - Quá sáng: Ảnh hưởng đến cảm biến
        - Lý tưởng: 300-500 lux
        """
        illumination_levels = np.linspace(10, 2000, 100)
        accuracy = []
        
        for lux in illumination_levels:
            if lux < 50:  # Quá tối
                acc = 40 + (lux / 50) * 10
            elif lux < 300:  # Tối hơn mức lý tưởng
                acc = 50 + ((lux - 50) / 250) * 40
            elif lux <= 500:  # Khoảng lý tưởng
                acc = 90 + np.random.normal(0, 1)
            elif lux <= 1000:  # Hơi sáng
                acc = 90 - ((lux - 500) / 500) * 15
            else:  # Quá sáng
                acc = 75 - ((lux - 1000) / 1000) * 25
            
            accuracy.append(max(min(acc + np.random.normal(0, 2), 100), 20))
        
        self.results['illumination'] = {
            'levels': illumination_levels.tolist(),
            'accuracy': accuracy,
            'optimal_range': [300, 500],
            'unit': 'lux'
        }
        return illumination_levels, accuracy
    
    def simulate_temperature_impact(self):
        """
        Mô phỏng ảnh hưởng của nhiệt độ lên các cảm biến sinh trắc học
        - Nhiệt độ quá thấp: Cảm biến hoạt động kém
        - Nhiệt độ quá cao: Cảm biến bị hỏng hoặc suy giảm hiệu suất
        - Khoảng lý tưởng: 15-35°C
        """
        temperatures = np.linspace(-10, 50, 100)
        accuracy = []
        
        for temp in temperatures:
            if temp < 0:  # Quá lạnh
                acc = 40 + (temp + 10) / 10 * 10
            elif temp < 15:  # Lạnh hơn mức lý tưởng
                acc = 50 + (temp / 15) * 30
            elif temp <= 35:  # Khoảng lý tưởng
                acc = 85 + np.random.normal(0, 2)
            elif temp <= 45:  # Nóng hơn mức lý tưởng
                acc = 85 - ((temp - 35) / 10) * 20
            else:  # Quá nóng
                acc = 65 - ((temp - 45) / 5) * 15
            
            accuracy.append(max(min(acc + np.random.normal(0, 1.5), 100), 25))
        
        self.results['temperature'] = {
            'levels': temperatures.tolist(),
            'accuracy': accuracy,
            'optimal_range': [15, 35],
            'unit': '°C'
        }
        return temperatures, accuracy
    
    def simulate_humidity_impact(self):
        """
        Mô phỏng ảnh hưởng của độ ẩm lên các cảm biến vân tay và khuôn mặt
        - Độ ẩm quá thấp: Tay khô, vân tay không rõ
        - Độ ẩm quá cao: Tạo độ ẩm lên cảm biến, ảnh hưởng đến hình ảnh
        - Khoảng lý tưởng: 40-60%
        """
        humidity_levels = np.linspace(10, 95, 100)
        accuracy = []
        
        for humidity in humidity_levels:
            if humidity < 30:  # Quá khô
                acc = 60 + (humidity / 30) * 15
            elif humidity < 40:  # Hơi khô
                acc = 75 + ((humidity - 30) / 10) * 10
            elif humidity <= 60:  # Khoảng lý tưởng
                acc = 88 + np.random.normal(0, 1.5)
            elif humidity <= 80:  # Hơi ẩm
                acc = 88 - ((humidity - 60) / 20) * 15
            else:  # Quá ẩm
                acc = 73 - ((humidity - 80) / 15) * 20
            
            accuracy.append(max(min(acc + np.random.normal(0, 1.5), 100), 30))
        
        self.results['humidity'] = {
            'levels': humidity_levels.tolist(),
            'accuracy': accuracy,
            'optimal_range': [40, 60],
            'unit': '%'
        }
        return humidity_levels, accuracy
    
    def simulate_noise_impact(self):
        """
        Mô phỏng ảnh hưởng của tiếng ồn lên hệ thống sinh trắc học âm thanh
        và cảm biến nhạy cảm khác
        - Tiếng ồn tăng làm giảm chất lượng tín hiệu
        - Khoảng lý tưởng: dưới 60 dB
        """
        noise_levels = np.linspace(20, 100, 100)
        accuracy = []
        
        for noise in noise_levels:
            if noise < 40:  # Yên tĩnh
                acc = 92 + np.random.normal(0, 1)
            elif noise < 60:  # Bình thường
                acc = 92 - ((noise - 40) / 20) * 10
            elif noise < 80:  # Ồn
                acc = 82 - ((noise - 60) / 20) * 15
            else:  # Rất ồn
                acc = 67 - ((noise - 80) / 20) * 22
            
            accuracy.append(max(min(acc + np.random.normal(0, 2), 100), 20))
        
        self.results['noise'] = {
            'levels': noise_levels.tolist(),
            'accuracy': accuracy,
            'optimal_range': [20, 60],
            'unit': 'dB'
        }
        return noise_levels, accuracy
    
    def simulate_blur_impact(self):
        """
        Mô phỏng ảnh hưởng của độ mờ (chuyển động, tiêu cự) 
        lên hệ thống nhận dạng khuôn mặt
        - Độ mờ cao làm giảm đáng kể độ chính xác
        """
        blur_levels = np.linspace(0, 100, 100)
        accuracy = []
        
        for blur in blur_levels:
            if blur < 10:  # Rất sắc nét
                acc = 94 + np.random.normal(0, 1)
            elif blur < 30:  # Sắc nét
                acc = 94 - (blur / 30) * 8
            elif blur < 60:  # Hơi mờ
                acc = 86 - ((blur - 30) / 30) * 25
            else:  # Rất mờ
                acc = 61 - ((blur - 60) / 40) * 35
            
            accuracy.append(max(min(acc + np.random.normal(0, 2), 100), 10))
        
        self.results['blur'] = {
            'levels': blur_levels.tolist(),
            'accuracy': accuracy,
            'optimal_range': [0, 10],
            'unit': '%'
        }
        return blur_levels, accuracy
    
    def analyze_combined_factors(self):
        """
        Phân tích ảnh hưởng của nhiều yếu tố kết hợp lên độ chính xác
        """
        scenarios = []
        
        # Điều kiện lý tưởng
        optimal = {
            'name': 'Điều kiện lý tưởng',
            'illumination': 400,
            'temperature': 25,
            'humidity': 50,
            'noise': 40,
            'blur': 5,
            'accuracy': 95
        }
        scenarios.append(optimal)
        
        # Điều kiện xấu
        poor = {
            'name': 'Điều kiện xấu',
            'illumination': 100,
            'temperature': 40,
            'humidity': 80,
            'noise': 85,
            'blur': 60,
            'accuracy': 52
        }
        scenarios.append(poor)
        
        # Điều kiện trung bình
        average = {
            'name': 'Điều kiện trung bình',
            'illumination': 300,
            'temperature': 22,
            'humidity': 55,
            'noise': 65,
            'blur': 25,
            'accuracy': 78
        }
        scenarios.append(average)
        
        self.results['scenarios'] = scenarios
        return scenarios
    
    def calculate_combined_accuracy(self, illumination, temperature, humidity, noise, blur):
        """
        Tính toán độ chính xác kết hợp dựa trên các yếu tố môi trường
        """
        # Áp dụng hàm ảnh hưởng cho mỗi yếu tố
        base_accuracy = 100
        
        # Illumination (ideal: 300-500)
        if illumination < 100 or illumination > 1000:
            ill_factor = 0.70
        elif illumination < 300 or illumination > 800:
            ill_factor = 0.85
        else:
            ill_factor = 1.0
        
        # Temperature (ideal: 15-35)
        if temperature < 5 or temperature > 45:
            temp_factor = 0.70
        elif temperature < 15 or temperature > 35:
            temp_factor = 0.85
        else:
            temp_factor = 1.0
        
        # Humidity (ideal: 40-60)
        if humidity < 20 or humidity > 85:
            hum_factor = 0.75
        elif humidity < 40 or humidity > 70:
            hum_factor = 0.90
        else:
            hum_factor = 1.0
        
        # Noise (ideal: < 60 dB)
        if noise > 80:
            noise_factor = 0.60
        elif noise > 70:
            noise_factor = 0.75
        elif noise > 60:
            noise_factor = 0.85
        else:
            noise_factor = 1.0
        
        # Blur (ideal: < 10%)
        if blur > 70:
            blur_factor = 0.40
        elif blur > 50:
            blur_factor = 0.60
        elif blur > 30:
            blur_factor = 0.80
        else:
            blur_factor = 1.0
        
        # Tính độ chính xác kết hợp (trung bình có trọng số)
        combined_accuracy = base_accuracy * (
            0.2 * ill_factor +
            0.2 * temp_factor +
            0.15 * hum_factor +
            0.2 * noise_factor +
            0.25 * blur_factor
        )
        
        return combined_accuracy
    
    def generate_report(self):
        """Tạo báo cáo chi tiết"""
        report = f"""
╔════════════════════════════════════════════════════════════════════════════╗
║     PHÂN TÍCH ẢNH HƯỞNG CỦA CÁC YẾU TỐ MÔI TRƯỜNG LÊN HỆ THỐNG SINH TRẮC   ║
║════════════════════════════════════════════════════════════════════════════║

📊 PHÂN TÍCH CHI TIẾT:

1. ☀️  ĐỘ SÁNG (ILLUMINATION)
   ├─ Khoảng lý tưởng: 300-500 lux
   ├─ Vấn đề quá tối: Hình ảnh không đủ thông tin
   ├─ Vấn đề quá sáng: Làm hỏng cảm biến hoặc tạo quá chói
   └─ Độ chính xác: 20-98%

2. 🌡️  NHIỆT ĐỘ (TEMPERATURE)
   ├─ Khoảng lý tưởng: 15-35°C
   ├─ Quá lạnh: Các linh kiện điện tử hoạt động kém
   ├─ Quá nóng: Suy giảm hiệu năng cảm biến
   └─ Độ chính xác: 25-96%

3. 💧 ĐỘ ẨM (HUMIDITY)
   ├─ Khoảng lý tưởng: 40-60%
   ├─ Quá khô: Vân tay không rõ, tay khô
   ├─ Quá ẩm: Hình thành sương mờ trên cảm biến
   └─ Độ chính xác: 30-93%

4. 🔊 TIẾNG ỒN (NOISE - cho hệ thống sinh trắc âm thanh)
   ├─ Khoảng lý tưởng: < 60 dB
   ├─ Vấn đề: Làm giảm chất lượng tín hiệu âm thanh
   ├─ Dưới 60dB: Môi trường yên tĩnh
   └─ Độ chính xác: 20-96%

5. 📸 ĐỘ MỜ (BLUR - chuyển động, tiêu cự)
   ├─ Khoảng lý tưởng: < 10%
   ├─ Nguyên nhân: Chuyển động của đối tượng, tiêu cự kém
   ├─ 0-10%: Ảnh rất sắc nét
   └─ Độ chính xác: 10-98%

═══════════════════════════════════════════════════════════════════════════

🎯 CÁC KHUYẾN NGHỊ:

1. Hệ thống nhận dạng khuôn mặt:
   ✓ Đảm bảo ánh sáng đủ (300-500 lux)
   ✓ Giữ nhiệt độ phòng 15-35°C
   ✓ Tránh chuyển động nhanh
   ✓ Sử dụng trong môi trường yên tĩnh

2. Hệ thống quét vân tay:
   ✓ Độ ẩm 40-60% để vân tay rõ
   ✓ Tránh quá nóng làm tay mồ hôi
   ✓ Tuy nhiên cũng cần một chút ẩm để vân tay hình thành

3. Hệ thống quét mống mắt:
   ✓ Ánh sáng bình thường để mắt phản ứng tốt
   ✓ Tránh quá gần hoặc quá xa
   ✓ Giữ mặt ổn định

═══════════════════════════════════════════════════════════════════════════

📈 PHÂN TÍCH SCENARIO:
"""
        
        if 'scenarios' in self.results:
            for scenario in self.results['scenarios']:
                combined = self.calculate_combined_accuracy(
                    scenario['illumination'],
                    scenario['temperature'],
                    scenario['humidity'],
                    scenario['noise'],
                    scenario['blur']
                )
                report += f"""
   {scenario['name']}:
   ├─ Độ sáng: {scenario['illumination']} lux
   ├─ Nhiệt độ: {scenario['temperature']}°C
   ├─ Độ ẩm: {scenario['humidity']}%
   ├─ Tiếng ồn: {scenario['noise']} dB
   ├─ Độ mờ: {scenario['blur']}%
   └─ 🎯 Độ chính xác dự kiến: {combined:.1f}%
"""
        
        report += """
════════════════════════════════════════════════════════════════════════════╝
"""
        return report


def main():
    """Hàm chính"""
    print("\n🔬 Đang phân tích ảnh hưởng của các yếu tố môi trường...\n")
    
    analyzer = BiometricEnvironmentalAnalysis()
    
    # Chạy các mô phỏng
    print("[1/5] Phân tích độ sáng...")
    ill_levels, ill_accuracy = analyzer.simulate_illumination_impact()
    
    print("[2/5] Phân tích nhiệt độ...")
    temp_levels, temp_accuracy = analyzer.simulate_temperature_impact()
    
    print("[3/5] Phân tích độ ẩm...")
    hum_levels, hum_accuracy = analyzer.simulate_humidity_impact()
    
    print("[4/5] Phân tích tiếng ồn...")
    noise_levels, noise_accuracy = analyzer.simulate_noise_impact()
    
    print("[5/5] Phân tích độ mờ...")
    blur_levels, blur_accuracy = analyzer.simulate_blur_impact()
    
    # Phân tích các scenario
    scenarios = analyzer.analyze_combined_factors()
    
    # In báo cáo
    report = analyzer.generate_report()
    print(report)
    
    # Tạo biểu đồ
    print("\n📊 Tạo biểu đồ...\n")
    
    fig, axes = plt.subplots(2, 3, figsize=(16, 10))
    fig.suptitle('Ảnh hưởng của các yếu tố môi trường lên độ chính xác hệ thống sinh trắc học', 
                 fontsize=16, fontweight='bold', y=0.995)
    
    # Biểu đồ 1: Độ sáng
    ax = axes[0, 0]
    ax.plot(ill_levels, ill_accuracy, 'o-', linewidth=2, markersize=3, color='#FF9500', label='Độ chính xác')
    ax.axvspan(300, 500, alpha=0.2, color='green', label='Khoảng lý tưởng')
    ax.set_xlabel('Độ sáng (lux)', fontsize=10, fontweight='bold')
    ax.set_ylabel('Độ chính xác (%)', fontsize=10, fontweight='bold')
    ax.set_title('1️⃣ Ảnh hưởng của Độ sáng', fontsize=11, fontweight='bold')
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=9)
    ax.set_ylim(0, 105)
    
    # Biểu đồ 2: Nhiệt độ
    ax = axes[0, 1]
    ax.plot(temp_levels, temp_accuracy, 'o-', linewidth=2, markersize=3, color='#FF3B30', label='Độ chính xác')
    ax.axvspan(15, 35, alpha=0.2, color='green', label='Khoảng lý tưởng')
    ax.set_xlabel('Nhiệt độ (°C)', fontsize=10, fontweight='bold')
    ax.set_ylabel('Độ chính xác (%)', fontsize=10, fontweight='bold')
    ax.set_title('2️⃣ Ảnh hưởng của Nhiệt độ', fontsize=11, fontweight='bold')
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=9)
    ax.set_ylim(0, 105)
    
    # Biểu đồ 3: Độ ẩm
    ax = axes[0, 2]
    ax.plot(hum_levels, hum_accuracy, 'o-', linewidth=2, markersize=3, color='#34C759', label='Độ chính xác')
    ax.axvspan(40, 60, alpha=0.2, color='green', label='Khoảng lý tưởng')
    ax.set_xlabel('Độ ẩm (%)', fontsize=10, fontweight='bold')
    ax.set_ylabel('Độ chính xác (%)', fontsize=10, fontweight='bold')
    ax.set_title('3️⃣ Ảnh hưởng của Độ ẩm', fontsize=11, fontweight='bold')
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=9)
    ax.set_ylim(0, 105)
    
    # Biểu đồ 4: Tiếng ồn
    ax = axes[1, 0]
    ax.plot(noise_levels, noise_accuracy, 'o-', linewidth=2, markersize=3, color='#5856D6', label='Độ chính xác')
    ax.axvspan(20, 60, alpha=0.2, color='green', label='Khoảng lý tưởng')
    ax.set_xlabel('Tiếng ồn (dB)', fontsize=10, fontweight='bold')
    ax.set_ylabel('Độ chính xác (%)', fontsize=10, fontweight='bold')
    ax.set_title('4️⃣ Ảnh hưởng của Tiếng ồn', fontsize=11, fontweight='bold')
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=9)
    ax.set_ylim(0, 105)
    
    # Biểu đồ 5: Độ mờ
    ax = axes[1, 1]
    ax.plot(blur_levels, blur_accuracy, 'o-', linewidth=2, markersize=3, color='#FF2D55', label='Độ chính xác')
    ax.axvspan(0, 10, alpha=0.2, color='green', label='Khoảng lý tưởng')
    ax.set_xlabel('Độ mờ (%)', fontsize=10, fontweight='bold')
    ax.set_ylabel('Độ chính xác (%)', fontsize=10, fontweight='bold')
    ax.set_title('5️⃣ Ảnh hưởng của Độ mờ', fontsize=11, fontweight='bold')
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=9)
    ax.set_ylim(0, 105)
    
    # Biểu đồ 6: So sánh các scenario
    ax = axes[1, 2]
    scenario_names = [s['name'] for s in scenarios]
    scenario_accuracy = [
        analyzer.calculate_combined_accuracy(
            s['illumination'], s['temperature'], s['humidity'], s['noise'], s['blur']
        ) for s in scenarios
    ]
    
    colors = ['#34C759', '#FF9500', '#FF3B30']
    bars = ax.bar(scenario_names, scenario_accuracy, color=colors, alpha=0.7, edgecolor='black', linewidth=2)
    
    for bar, acc in zip(bars, scenario_accuracy):
        height = bar.get_height()
        ax.text(bar.get_x() + bar.get_width()/2., height,
                f'{acc:.1f}%', ha='center', va='bottom', fontweight='bold', fontsize=10)
    
    ax.set_ylabel('Độ chính xác (%)', fontsize=10, fontweight='bold')
    ax.set_title('6️⃣ So sánh các Scenario', fontsize=11, fontweight='bold')
    ax.set_ylim(0, 110)
    ax.grid(True, alpha=0.3, axis='y')
    plt.setp(ax.xaxis.get_majorticklabels(), rotation=15, ha='right')
    
    plt.tight_layout()
    plt.savefig('biometric_environmental_analysis.png', dpi=300, bbox_inches='tight')
    print("✅ Biểu đồ đã được lưu: biometric_environmental_analysis.png\n")
    
    # Lưu kết quả vào JSON
    with open('biometric_analysis_results.json', 'w', encoding='utf-8') as f:
        json.dump(analyzer.results, f, ensure_ascii=False, indent=2)
    print("✅ Kết quả chi tiết đã được lưu: biometric_analysis_results.json\n")
    
    # In một số thống kê quan trọng
    print("📈 THỐNG KÊ QUAN TRỌNG:\n")
    print(f"   • Độ chính xác cao nhất với độ sáng lý tưởng: {max(ill_accuracy):.1f}%")
    print(f"   • Độ chính xác cao nhất với nhiệt độ lý tưởng: {max(temp_accuracy):.1f}%")
    print(f"   • Độ chính xác cao nhất với độ ẩm lý tưởng: {max(hum_accuracy):.1f}%")
    print(f"   • Độ chính xác cao nhất với tiếng ồn tối thiểu: {max(noise_accuracy):.1f}%")
    print(f"   • Độ chính xác cao nhất với độ mờ tối thiểu: {max(blur_accuracy):.1f}%")
    print("\n✅ Phân tích hoàn tất!\n")


if __name__ == "__main__":
    main()
