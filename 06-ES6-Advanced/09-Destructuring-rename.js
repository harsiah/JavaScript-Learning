//contoh 1//
const employe = {
    name: "andi",
    salary: 5000000
};

const { name: employeName, salary: employeSalary } = employe;

console.log(employeName);
console.log(employeSalary);

//contoh 2//
const employee = {
    name: "isha",
    position: "fo"
};

const { name, salary= 3000 } = employee;
console.log(name);
console.log(salary);