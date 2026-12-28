//latihan OOP 1//

class product {
    constructor(name, price, stok) {
        this.name = name;
        this.price = price;
        this.stok = stok;
    }
}
const mobile = new product("mobile", 9000000, 5);

console.log(mobile);

//LATIHAN OOP 2//

class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

const User1 = new User("dinda", 25);
const User2 = new User("harsiah", 31);

console.log(User1.name);
console.log(User2.age);

//LATIHAN OOP 3//

class product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

const product1 = new product("keyboard", 700000);
const product2 = new product("mouse", 25000);

console.log(product1.price);
console.log(product2.name);

//LATIHAN OOP 4//

class product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    showInfo() {
        console.log(`nama produk: ${this.name}`);
        console.log(`harga: Rp${this.price}`);
    }
}
const laptop = new product("laptop", 9000000);

laptop.showInfo();