// for... in dung cho object
const student = {
    name: "Alex",
    age: 18,
    id: 10
};

for (let property in student) {
    console.log(property);
    console.log(student[property]);
}