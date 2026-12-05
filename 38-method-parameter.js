//contoh 1//

const product = {
    name: "laptop",
    price: 9000000,

    changePrice(newPrice) {
        this.price = newPrice;
    }
};

product.changePrice(7500000);

console.log(product.price);


//contoh 2//

const user = {
    name: "isha",
    age: 31,

    changeAge(newAge) {
        this.age = newAge;
    }
};

user.changeAge(32);
console.log(user.age);
