//1. map() : taọ ra một mảng mới dựa trên từng phần tử của mảng góc
// let numbers = [1,2,3,4];
// let newNumbers = numbers.map( num => num * 2); // num: đại diện cho từng phần từng trong mảng
// console.log(newNumbers); //[2, 4, 6, 8]

//2. filter(): tạo ra 1 mảng mới chứa các phần tử thoả mãn điều kiện trong hàm
// let numbers = [1,2,3,4];
// let newNumbers = numbers.filter( num => num % 2 === 0); // num: đại diện cho từng phần từng trong mảng
// console.log(newNumbers); // [2, 4]

//3. find(): trả về giá tị của phần từ đầu tiên của mảng thoả mãn điều kiện trong hàm,
// nếu không phần từ nào thoả mãn thì nó trả undefined
// let numbers = [1,2,3,4,5,6];
// let newNumbers = numbers.find( num => num % 2 === 0); // num: đại diện cho từng phần từng trong mảng
// console.log(newNumbers);  //2

//4. reduce(): trả về 1 giá trị duy nhất (từ trái sang phải)
// let numbers = [1,2,3];
// // let total = 0
// // for(const num of numbers) {
// //     total += num;
// // }
// let sum = numbers.reduce( (total, num ) => total + num, 0); // giá tr ban đầu của total = 0, thực hiện function + các num với total và trả về giá trị của total giống vòng lập for...of
// console.log(sum);  // 6

// //5. some(): kiêm tra xem có ít nhất 1 phần tử trong mảng thoả mãn điều kiêkn trong hàm hay không?. Trả true/false
// let numbers = [1,1,3,1,2];
// let hasEven = numbers.some( num => num % 2 === 0); // num: đại diện cho từng phần từng trong mảng
// console.log(hasEven);  //true

// //6. every(): kiểm tra tất cả các phần tử trong mảng có thoả mãn không. trả về true/ false
// let numbers = [1,1,3,1,2];
// let hasEven = numbers.every( num => num % 2 === 0); // num: đại diện cho từng phần từng trong mảng
// console.log(hasEven);  //false

// //7. push(): thêm 1 hoặc nhiều phần tử vào cuối mảng, trả về độ dài mới của mảng
// let numbers = [1, 2, 3, 4];
// numbers.push(5, 6);
// console.log(numbers); // [1, 2, 3, 4, 5, 6]


//8. shift():loại bỏ các phần tử đầu tiên của mảng, trả về phần thử bị loại bỏ
let numbers = [1, 2, 3, 4];
let newNumbers = numbers.shift(3);
console.log(numbers); // [2, 3, 4]
console.log(newNumbers); // 1

//9. sort(): sắp xếp các phần tử của mảng theo thứ tự tăng dần/ giảm dần
// Mặc đinh: a là số đứng trước, b là số đứng sau
// tăng dần dùng: sort() hoặc sort((a, b) => a - b)
// a - b: 