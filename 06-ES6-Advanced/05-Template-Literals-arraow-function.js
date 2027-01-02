//contoh 1//

const createProfile = (name, age) => {
    return `my name is ${name} and i am ${age} years old.`;
}
console.log(createProfile("dinda", 32));

//contoh 2//
const createProduct = (name, price, stok) => {
    return `product: ${name}, price: Rp${price}, stok: ${stok}`;
}

console.log(createProduct("mlik", 1000, 3))