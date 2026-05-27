/**
 * Hàm in hóa đơn chi tiết nhà hàng - Câu C2
 * @param {Array} items - Danh sách món ăn [{ name, price, quantity }]
 * @param {boolean} includeTip - Có tính tiền Tip 5% hay không (optional)
 */
function inHoaDon(items, includeTip = true) {
    // 1. Tính tổng tiền gốc của các món ăn
    let tongGoc = 0;
    for (let i = 0; i < items.length; i++) {
        tongGoc += items[i].price * items[i].quantity;
    }

    // 2. Tính phần trăm giảm giá theo hạn mức tổng tiền
    let phanTramGiam = 0;
    if (tongGoc > 1000000) {
        phanTramGiam = 15;
    } else if (tongGoc > 500000) {
        phanTramGiam = 10;
    }

    // 3. Check bẫy: Kiểm tra nếu hôm nay là Thứ Tư (Wednesday -> getDay() === 3)
    let homNay = new Date();
    if (homNay.getDay() === 3) {
        phanTramGiam += 5; // Giảm thêm 5%
    }

    // Tính số tiền được giảm
    let tienGiam = (tongGoc * phanTramGiam) / 100;
    let tienSauGiam = tongGoc - tienGiam;

    // 4. Tính VAT (8%) và Tip (5% nếu có) dựa trên số tiền sau giảm
    let vat = tienSauGiam * 0.08;
    let tip = includeTip ? (tienSauGiam * 0.05) : 0;

    // 5. Tổng số tiền cuối cùng phải thanh toán
    let thanhToan = tienSauGiam + vat + tip;

    // ==========================================
    // TIẾN HÀNH IN HÓA ĐƠN ĐỊNH DẠNG KHUNG ĐẸP
    // ==========================================
    console.log("╔══════════════════════════════════════════╗");
    console.log("║            HÓA ĐƠN NHÀ HÀNG              ║");
    console.log("╠══════════════════════════════════════════╣");

    // Duyệt in từng món ăn, căn lề tự động cho khung không bị méo
    for (let i = 0; i < items.length; i++) {
        let item = items[i];
        let thanhTienItem = item.price * item.quantity;
        
        // Tạo chuỗi nội dung món: "1. Phở bò      x2    @65k"
        let lineLeft = `${i + 1}. ${item.name}`.padEnd(16) + `x${item.quantity}`.padEnd(6) + `@${item.price / 1000}k`;
        let lineRight = `= ${thanhTienItem / 1000}k`;
        
        // Ghép dòng vào khung vuông
        console.log("║ " + lineLeft.padEnd(28) + lineRight.padStart(12) + " ║");
    }

    console.log("╠══════════════════════════════════════════╣");
    
    // In các dòng tổng kết chi phí
    console.log("║ " + "Tổng cộng:".padEnd(20) + `${tongGoc.toLocaleString()}đ`.padStart(20) + " ║");
    console.log("║ " + `Giảm giá (${phanTramGiam}%):`.padEnd(20) + `-${tienGiam.toLocaleString()}đ`.padStart(20) + " ║");
    console.log("║ " + "VAT (8%):".padEnd(20) + `${Math.round(vat).toLocaleString()}đ`.padStart(20) + " ║");
    console.log("║ " + `Tip (${includeTip ? '5' : '0'}%):`.padEnd(20) + `${Math.round(tip).toLocaleString()}đ`.padStart(20) + " ║");
    
    console.log("╠══════════════════════════════════════════╣");
    console.log("║ " + "THANH TOÁN:".padEnd(20) + `${Math.round(thanhToan).toLocaleString()}đ`.padStart(20) + " ║");
    console.log("╚══════════════════════════════════════════╝");
}

// ==========================================
// BỘ DỮ LIỆU TEST CASES (CHẠY THỬ)
// ==========================================

// Test case 1: Hóa đơn bình thường dưới 500k (Giống mẫu của thầy)
const danhSachMon1 = [
    { name: "Phở bò", price: 65000, quantity: 2 },
    { name: "Trà đá", price: 5000, quantity: 3 },
    { name: "Bún chả", price: 55000, quantity: 1 }
];
console.log("TEST CASE 1: HÓA ĐƠN DƯỚI 500K");
inHoaDon(danhSachMon1, true);

// Test case 2: Hóa đơn khủng trên 1 triệu để kích hoạt giảm giá mạnh
const danhSachMon2 = [
    { name: "Lẩu cá hồi", price: 450000, quantity: 2 },
    { name: "Bò sốt vang", price: 180000, quantity: 2 },
    { name: "Bia tết", price: 25000, quantity: 10 }
];
console.log("\nTEST CASE 2: HÓA ĐƠN TRÊN 1 TRIỆU (GIẢM GIÁ KHỦNG)");
inHoaDon(danhSachMon2, true);