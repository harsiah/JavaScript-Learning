const numbers = [10, 20, 30];
const newNumber = [...numbers, 40, 50];
console.log(newNumber);

//contoh 2//
const fruit = ["banana", "coconut", "apple"];
const newFruit = [...fruit, "mango", "durian"];

console.log(newFruit);
console.log(fruit);

//spread operator pada object//
const user = {
    name: "dinda",
    age: 20
};
const newUser = {
    ...user,
    city: "bali"
};

console.log(newUser);