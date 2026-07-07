/**
 * HỆ THỐNG KHO VẬN - TECHLOGISTICS (OPTIMIZED CODE)
 */

// =========================================================================
// NHIỆM VỤ 1: ĐỒNG BỘ DỮ LIỆU (Sửa lỗi Infinite Loop)
// =========================================================================
function syncOrdersFixed() {
    let attempts = 0;
    const maxAttempts = 5;

    console.log("--- BẮT ĐẦU ĐỒNG BỘ ĐƠN HÀNG ---");
    while (attempts < maxAttempts) {
        let networkError = true; // Giả lập lỗi mạng liên tục
        
        if (networkError) {
            // TỐI ƯU: Tăng biến đếm TRƯỚC khi gọi continue để vòng lặp có điểm dừng
            attempts++; 
            console.log(`❌ Lỗi mạng lần ${attempts}, đang thử lại...`);
            continue; 
        }
        
        console.log("🎉 Đồng bộ thành công!");
        break;
    }
    console.log("🛑 Dừng tiến trình: Đã thử tối đa 5 lần không thành công.\n");
}

// =========================================================================
// NHIỆM VỤ 2: QUÉT ĐƠN HÀNG TRÙNG LẶP (Tối ưu chỉ số biên j = i + 1)
// =========================================================================
function findDuplicateOrdersOptimized(orders) {
    let duplicates = [];
    let iterations = 0;

    // Vòng lặp ngoài chạy đến sát phần tử cuối cùng
    for (let i = 0; i < orders.length - 1; i++) {
        // TỐI ƯU CORE: j luôn bắt đầu từ i + 1, loại bỏ hoàn toàn xử lý thừa (冗長な処理)
        for (let j = i + 1; j < orders.length; j++) {
            iterations++;
            
            // Không cần check (i !== j) nữa vì j luôn lớn hơn i
            if (orders[i] === orders[j]) {
                if (!duplicates.includes(orders[i])) {
                    duplicates.push(orders[i]);
                }
                break; // TỐI ƯU THÊM: Tìm thấy trùng rồi thì không cần quét các phần tử j tiếp theo cho i này nữa
            }
        }
    }
    console.log(`📊 Tổng số bước lặp (Mã mới tối ưu): ${iterations}`);
    return duplicates;
}

// =========================================================================
// BƯỚC 4: VẬN HÀNH & ĐO ĐẠC HIỆU NĂNG (BENCHMARK)
// =========================================================================
function runLogisticsSystem() {
    // 1. Kiểm tra Nhiệm vụ 1
    syncOrdersFixed();

    // 2. Kiểm tra Nhiệm vụ 2 với mảng mẫu dummy ban đầu
    const dummyOrders = ["VN123", "VN456", "VN789", "VN123", "VN999", "VN456"];
    console.log("--- TEST CHỨC NĂNG QUÉT TRÙNG LẶP (DATA NHỎ) ---");
    let result = findDuplicateOrdersOptimized(dummyOrders);
    console.log("Các đơn hàng trùng:", result); // Output: ['VN123', 'VN456']

    console.log("\n------------------------------------------------");
    console.log("⚡ BẮT ĐẦU KIỂM THỬ CHỊU TẢI CHỨNG MINH HIỆU NĂNG VỚI 2000 RECORD");
    console.log("------------------------------------------------");

    // Giả lập mảng lớn 2.000 đơn hàng
    let largeOrders = [];
    for (let i = 0; i < 2000; i++) {
        largeOrders.push(`MÃ_ĐƠN_${i % 150}`); // Tạo dữ liệu lặp lại tuần hoàn
    }

    // Tính toán nhẩm số bước lặp của code cũ: 2000 * 2000 = 4,000,000 vòng
    console.log(`[Legacy Code dự kiến]: Sẽ phải chạy 4,000,000 vòng lặp.`);

    // Đo thời gian chạy thực tế của code mới bằng console.time()
    console.time("⏱️ Thời gian thực thi mã nguồn mới");
    findDuplicateOrdersOptimized(largeOrders);
    console.timeEnd("⏱️ Thời gian thực thi mã nguồn mới");
}

runLogisticsSystem();