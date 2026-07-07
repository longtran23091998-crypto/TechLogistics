# AI PROMPT LOG - TECHLOGISTICS PERFORMANCE TUNING
**Project**: TechLogistics Warehouse Management System  
**Engineer**: Performance Engineer (Junior)  
**Mentor**: Senior Developer ("Senpai")  
**Date**: 2026-07-07  

---

## 📝 Mục tiêu (Objective)
Tài liệu này lưu trữ lại toàn bộ lịch sử các câu lệnh (Prompts) được sử dụng để tương tác với AI nhằm cô lập "hố đen" lỗi vòng lặp vô tận ở module đồng bộ đơn hàng và tối ưu hóa hiệu năng thuật toán quét đơn trùng lặp bằng cách cấu trúc lại chỉ số biên ($j = i + 1$).

---

## ⏱️ Chi tiết lịch sử câu lệnh (Prompt History)

### 🔹 Prompt 1: Gửi bối cảnh sập kho vận & Yêu cầu phân tích mã nguồn cũ (Legacy Code)
* **Mục đích**: Gửi dữ liệu lỗi của hệ thống TechLogistics cho AI. Yêu cầu định vị chính xác vị trí gây lỗi treo máy `Infinite Loop` ở Nhiệm vụ 1 và tính toán nhẩm số lượng phép tính dư thừa ở Nhiệm vụ 2.
* **Nội dung Prompt**:
    > *"Bạn là một Performance Engineer cao cấp đóng vai Senpai... Hệ thống quản lý kho vận của TechLogistics vừa bị sập toàn bộ server ngay trong đợt sale lớn nhất năm... [Đính kèm toàn bộ mô tả yêu cầu từ Bước 1 đến Bước 4 và đoạn mã nguồn lỗi của TechLogistics]. Giúp em gỡ lỗi khẩn cấp."*

### 🔹 Prompt 2: Yêu cầu kết xuất dữ liệu đo đạc chịu tải (Stress Test & Benchmark)
* **Mục đích**: Đề nghị AI chạy thực tế thuật toán trên môi trường giả lập với quy mô dữ liệu lớn **20.000 đơn hàng**, sau đó xuất ra file báo cáo hiệu năng `performance_report.txt` đối sánh trực quan về số lượng vòng lặp (iterations) và thời gian xử lý (milliseconds) giữa hai phiên bản code.
* **Nội dung Prompt**:
    > *"Tạo File performance_report.txt: Chụp ảnh màn hình hoặc ghi lại log so sánh số lượng vòng lặp (iterations) và thời gian chạy (milliseconds) giữa code cũ và code mới với mảng 20.000 phần tử do AI sinh ra."*

### 🔹 Prompt 3: Yêu cầu ghi lại nhật ký câu lệnh tương tác hệ thống
* **Mục đích**: Lưu trữ lại tiến trình đặt câu hỏi của học viên với AI thành một file markdown lưu trữ lâu dài.
* **Nội dung Prompt**:
    > *"File ai_prompt_log.md: Lưu lại lịch sử các câu lệnh (prompts) học viên đã dùng để tương tác với AI."*

---

## 💡 Bài học thực chiến rút ra từ dự án
1. **Bản chất của lỗi `continue` trong vòng lặp**: Lệnh `continue` sẽ nhảy qua toàn bộ phần code phía dưới để sang vòng lặp mới. Nếu biến tăng bộ đếm (`attempts++`) đặt phía dưới lệnh này, hệ thống sẽ rơi vào vòng lặp vô tận lập tức. Hãy luôn tăng biến đếm trước khi chuyển hướng luồng lặp.
2. **Kỹ thuật tối ưu mảng lồng nhau ($O(N^2) \rightarrow O(N^2/2)$)**: Thay vì cho hai vòng lặp chạy đè lên nhau từ vị trí 0, việc tịnh tiến vòng lặp trong bằng công thức `let j = i + 1` giúp triệt tiêu hoàn toàn việc so sánh trùng lặp đảo ngược và loại bỏ phép so sánh tự thân (`i !== j`).
3. **Sức mạnh của lệnh `break` sớm (Early Exit)**: Khi mục tiêu chỉ cần xác định một phần tử có bị trùng hay không, việc `break` ngay lập tức khi tìm thấy cặp trùng đầu tiên sẽ tiết kiệm hàng triệu tài nguyên xử lý của CPU khi kích thước mảng tăng lên.