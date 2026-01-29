let username = "Nguyễn Lê Quốc Khánh";
let vaiTro = prompt("Nhập vai trò của bạn");
let soDuTK = 100000;
let trangThai = true;
let ngayQuaHan = 5;
//đặt làm hằng số 
const ADMIN = "admin";
const STUDENT = "student";
const GUEST = "guest";
switch (roleName) {
    case admin:
        console.log("chào admin, bạn có toàn quyền hệ thống ");
        break;
    case student:
        console.log("Chào sinh viên, bạn có thể mượn sách ");

        if (username && soDuTK >0 && trangThai) {
            console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
            if (ngayQuaHan <= 0) {
                console.log("cảm ơn bạn đã trả sách đúng hạn");
            } else if (ngayQuaHan >=1 && ngayQuaHan <= 5) {
                console.log("số tiền phạt: ", ngayQuaHan *5000);
            } else if (ngayQuaHan >= 6 && ngayQuaHan <= 10) {
                console.log("số tiền phạt: ", ngayQuaHan *10000);
            }else{
                console.log("số tiền phạt: ", 20000);
                console.log("TÀI KHOẢN BỊ KHÓA");
            }

        }else if (!username) {
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Tên đang bị để trống");
        }else if (soDuTK <= 0) {
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: số dư ko đủ");
        }else if (!trangThai) {
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: thẻ đã bị khóa");
        }else{
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: ko rõ");
        }
        break;
    case guest:
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ ");
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        break;
}
console.log ('
            ---HỆ THỐNG MƯỢN TRẢ===
            Người dùng: $(username);
    '

);