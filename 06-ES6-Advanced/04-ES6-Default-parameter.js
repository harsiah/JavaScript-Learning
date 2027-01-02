//contoh 1//

const greet = (name = "guest") => {
    return `hello, ${name}!`;
}
console.log(greet("dinda"));
console.log(greet());

//contoh 2//
const calculatePrice = (price, tax = 10) => {
    return price + (price * tax / 100);

};

console.log(calculatePrice(100000));
console.log(calculatePrice(100000, 5));
