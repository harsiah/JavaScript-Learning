//object seal//

const product = {
    name: "laptop",
    Price: 9000000
};

Object.seal(product);
product.Price = 8000000;
delete product.name;
console.log(product);


//object freeze//

const product = {
    name: "laptop",
    Price: 9000000
};

Object.freeze(product);
product.Price = 8000000;
console.log(product.Price);

//object hasOwn//

const product = {
    name: "laptop",
    price: 9000000
};

console.log(Object.hasOwn(product, "price"));
console.log(Object.hasOwn(product, "stock"));

//object fromEntries//

const productData = [
    ["name", "laptop"],
    ["price", 9000000],
    ["stock", 5]
];

const product =
    Object.fromEntries(productData);
console.log(product.price);

//object getOwnPropertyNames//

const laptop = {
    brand: "lenovo",
    price: 9000000,
    stock: 5
};

console.log(Object.getOwnPropertyNames(laptop).length);

//object is//

console.log(Object.is(10, 10));
console.log(Object.is("laptop", "mouse"));
console.log(Object.is(5, "5"));