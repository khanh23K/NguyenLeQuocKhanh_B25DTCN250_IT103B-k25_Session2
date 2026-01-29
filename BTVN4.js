let namebook = prompt("Nhập tên sách: ");
let username = prompt("Nhập tên người mượn: ");
let favoriteLevel = parseInt(prompt("Nhập mức độ yêu thích của bạn (1-5): "));

if (favoriteLevel == 5 || favoriteLevel == 4 ) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
    
} else if (favoriteLevel == 3 ) {
    console.log("Sách này khá ổn, có thể mượn");
    
}else if (favoriteLevel == 2 || favoriteLevel == 1 ) {
    console.log("Sách này khá ổn, có thể mượn");
    
}else{
    console.log("lỗi số ko có trong yêu cầu");
    
}