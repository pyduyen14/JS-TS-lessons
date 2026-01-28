// let student1 = {
//     name: "Nga",
//     city: "HN"
// };

// let student2 = {
//     name: "Phu",
//     city: "DN"
// };

// console.log(student1);
// console.log(student2);

class Student {
    // thuoc tinh chung
    name: string;
    city: string;

    // ham khoi tao
    constructor(name1: string, city1: string){
        this.name = name1;
        this.city = city1;
    }

    sayMyName(){
        console.log(`My name is ${this.name}`);
    };
    
    saySomeThing(message?: string) { // dấu ? này có thể điền hoặc không điền
        if(message) {
            console.log(`${this.name} says: ${message}`);
        } else {
            console.log("Nothing");
        }
        
    }
}

let student1 = new Student("Nga","HP");
let student2 = new Student("Phu","DN");

// console.log(student1);
// console.log(student2);

// student1.sayMyName();
// student2.sayMyName();


student1.saySomeThing("Hello");
student2.saySomeThing("Hi");
student1.saySomeThing();