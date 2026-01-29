let namebook = prompt("Nhập tên sách: ");
let bookStatus = prompt("Nhập trạng thái sách: ");
let yearOfPublication = Number(prompt("Nhập năm xuất bản: "));

let year=new Date().getFullYear();

let yearnumber= year - yearOfPublication;

if (bookStatus == "có sẵn" && yearnumber <= 5) {
    console.log("Sách này mới và có sẵn để mượn");
    
} else if (bookStatus == "đã mượn" && yearnumber <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    
}  else if (bookStatus == "đã mượn" && yearnumber < 10) {
    console.log("Sách này đã mượn và khá cũ");
    
}else if (bookStatus === "có sẵn" && yearnumber > 5) {
    console.log("Sách này có sẵn nhưng đã lâu năm");
} 
else {
    console.log("Thông tin sách không hợp lệ");
}


