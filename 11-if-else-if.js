const score = 11;

// 0 - 5 : Yeu

// 5 - 7 : Trung binh

// 7 - 9 : Kha

// 9 - 10: Gioi

if(score >= 0 && score <= 5) {
    console.log("Hoc luc yeu");
} else if (score > 5 && score <= 7) {
    console.log("Hoc luc TB");
} else if (score > 7 && score <= 9) {
    console.log("Hoc luc Kha");
} else {
    console.log("Hoc luc Gioi");
}