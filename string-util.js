// 1. trim() dùng để loại bỏ khoảng trắng
let str = "  Javascript is awesome  ";
console.log(str.trim());

//2. toLowerCase() va toUpperCase(): chuyển đổi tất cả ký tự trong chuôi thành Thường/ Hoa
console.log(str.toLowerCase());
console.log(str.toUpperCase());

//3. includes(): tra về true/false, dùng để kiểm tra chuôi có chứ chuỗi con hay không
console.log(str.includes("awesome"));
console.log(str.includes("Awesome"));

//4. replace(): dùng để thay thế chuỗi bằng chuỗi khác
console.log(str.replace("awesome","fun"));

//5. split(): chia 1 chuỗi thành 1 array cac chuôi con dựa trên ký tự phân cách
let words = str.split(" ");
console.log(words);

const email = "emailA@gmail.com,emailB@gmail.com";
console.log(email.split(","));

//6. substring(): trả về 1 phần của chuỗi, bắt đầu từ index được chỉ định hoặc đến cuỗi chuỗi
console.log(str.substring(0,12));
console.log(str.substring(13));

//7 indexOf(): trả về vị trí xuất hiện đầu tiên của chuỗi, nếu không tìm thấy nó
let str1 = "HELLO WORLD WORLD";
console.log(str1.indexOf("L"));

for(let i = 0; i <= str1.length; i++){
    if(str1[i] === "L"){
        console.log(i);
    }
}