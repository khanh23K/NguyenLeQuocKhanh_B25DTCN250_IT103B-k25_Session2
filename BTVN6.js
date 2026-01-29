let tenSach = prompt("Nhập tên sách:");
let tenNguoiMuon = prompt("Nhập tên người mượn:");
let tinhTrangSach = prompt("Nhập tình trạng sách (có sẵn / đã mượn / không có sẵn):");
let soNgayMuon = parseInt(prompt("Nhập số ngày mượn:"));
let coTheThuVien = prompt("Bạn có thẻ thư viện không? (có / không):");

if (tinhTrangSach === "có sẵn" && coTheThuVien === "có") {
    console.log("Chúc mừng, bạn có thể mượn sách này");
} 
else if (tinhTrangSach === "đã mượn" && soNgayMuon < 30) {
    if (coTheThuVien === "có") {
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    } else {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
} 
else if (tinhTrangSach === "không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
} 
else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}

console.log("Tên sách:", tenSach);
console.log("Người mượn:", tenNguoiMuon);
console.log("Tình trạng sách:", tinhTrangSach);
console.log("Số ngày mượn:", soNgayMuon);
console.log("Có thẻ thư viện:", coTheThuVien);
