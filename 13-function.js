function sayHello(){
    console.log("Hello");
}

// sayHello();

// In 2 lần: 1->10, say Hello
// không dung function
// for(let i = 1; i <= 10; i++){
//     console.log("Hello");
// }
// for(let i = 1; i <= 10; i++){
//     console.log("Hello");
// }

// Dung function
// function printNumber() {
//     for(let i = 1; i <= 10; i++){
//         console.log(i);
//     }
// }

// sayHello();
// printNumber();
// sayHello();
// printNumber();

// parameter
// function printNumber(n) {
//     for(let i = 1; i <= n; i++){
//         console.log(i);
//     }
// }

// printNumber(5);
// printNumber(10);
// printNumber(15);


// Return value
function getMax(a, b){
    console.log("XYZ");
    if(a > b){
        return a;
    }
    return b;
    console.log("ABC"); // dưới hàm return thì sẽ không hiện ra
}

const max = getMax(10, 15); // 15
console.log(max);
const max1 = getMax(20, 15);
console.log(max1);