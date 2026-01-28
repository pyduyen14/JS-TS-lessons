const student = {
    'id': 1,
    'name': "Alex",
    'age': 18
};

console.log(student);

// Loi ich
const sv1ID = 1;
const sv1Name = "Alex";
const sv1Age = 20;

const sv2ID = 2;
const sv2Name = "Ben";
const sv2Age = 18;

const sv3ID = 3;
const sv3Name = "Lucy";
const sv3Age = 19;

console.log(`- Thong tin SV1: ${sv1ID},  ${sv1Name}, ${sv1Age}`);
console.log(`- Thong tin SV2: ${sv2ID},  ${sv2Name}, ${sv2Age}`);
console.log(`- Thong tin SV3: ${sv3ID},  ${sv3Name}, ${sv3Age}`);

const sv1 = {
    'id': 1,
    'name': "Alex",
    'age': 20
};
const sv2 = {
    'id': 2,
    'name': "Nagi",
    'age': 18
};
const sv3 = {
    'id': 3,
    'name': "Luc",
    'age': 19
};

console.log(`- Thong tin SV1: ${sv1.id},  ${sv1.name}, ${sv1.age}`);
console.log(`- Thong tin SV2: ${sv2["id"]},  ${sv2.name}, ${sv2.age}`);
console.log(`- Thong tin SV3: ${sv3.id},  ${sv3.name}, ${sv3.age}`);

const student2 = {
    id: 3,
    name: "Luc",
    address: {
       province: "Ha Noi",
       isCaptital: true,
       country: "Viet Nam" 
    }
};

console.log(student2.address.province);
console.log(student2["address"].isCaptital);
console.log(student2["address"]["country"]);

// Them thuoc tinh cua object
let bike = {
    make: 'Yamaha',
    model: 'Y2F-R3'
};
console.log(bike);
bike.color = 'Blue';
bike["price new"] = 100;
console.log(bike);

// Xoa thuoc tinh cua object
let employee = {
    name: 'Le Van C',
    age: 30,
    department: 'HR'
};
console.log(employee);
delete employee.age;
console.log(employee);
