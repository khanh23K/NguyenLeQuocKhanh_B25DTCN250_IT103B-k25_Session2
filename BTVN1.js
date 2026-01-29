let namebook = prompt("Nhập tên sách: ");
let nameAuthour = prompt("Nhập tên tác giả: ");
let yearOfPublication = Number(prompt("Nhập năm xuất bản: "));

let year=new Date().getFullYear();

if (year ==yearOfPublication) {
    console.log("Đây là sách mới ");
    
} else if (year - yearOfPublication <= 5) {
    console.log("Đây là sách khá mới ");
    
}else{
    console.log("Đây là sách đã cũ");

}