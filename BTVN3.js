let tenSach = prompt("Nhập tên sách: ");
let theLoai = prompt("Nhập thể loại sách: ");
let tinhTrang = prompt("Nhập tình trạng sách : ");


if (theLoai == "Khoa học" || theLoai =="Lịch sử") {
    if (tinhTrang == "có") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
}else if (theLoai === "Văn học" || theLoai === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
    
}else{
    console.log("Thể loại sách không được hỗ trợ");
    
}

console.log("Tên sách:", tenSach);
console.log("Thể loại:", theLoai);
console.log("Tình trạng:", tinhTrang);