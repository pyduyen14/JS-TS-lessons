const arr1 = [10,15,20];
const arr2 = ["Playwright","Viet Nam"];
var mixedArr = ["Playwright", 10,true, null, {id: 1, name: "Alex"}];

// console.log(arr1);
// console.log(arr2);
// console.log(mixedArr);

// Do dai mang
// const arr = [1,2];
// console.log(arr.length);

// const arr = [20, 50, 40, 30];

// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }

// Truy xuat mang
// const arr = [20, 50, 40, 30];
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);

// Them phan tu vao dau cua mang
const arr = [20, 50];
console.log(arr);
arr.unshift(10);
console.log(arr);

// Them phan tu vao cuoi cua mang
arr.push(30);
console.log(arr);

// Xoa phan tu vao dau cua mang
arr.shift();
console.log(arr);

// Xoa phan tu vao cuoi cua mang
arr.pop();
console.log(arr);


