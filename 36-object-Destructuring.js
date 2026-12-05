const user = {
    name: "dinda",
    age: 31,
    city: "jakarta"
};

const { name, age, country= "indonesia" } = user;
console.log(name);
console.log(age);
console.log(country);
