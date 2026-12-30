//contoh method return-1//


class prodcut {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getPrice() {
        return this.price;
    }
}
const laptop = new prodcut("laptop", 9000000);
const result = laptop.getPrice();
console.log(result);

//contoh method return-2//

class product1 {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    calculateDiscount(discount) {
        return this.price - discount;
    }
}

const laptop1 = new product1("laptop", 9000000);
const finalPrice = laptop1.calculateDiscount(150000);
console.log(finalPrice);

//contoh method return-3//

class product2 {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    calculatedDiscount(discount) {
        return this.price - discount;
    }
}

const iphone15 = new product2("iphone15", 12000000);
const finalPrice1 = iphone15.calculatedDiscount(2500000);
console.log(finalPrice1);

//contoh method return-4//

class product3 {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    showInfo() {
        return `${this.name} - Rp${this.price}`;
    }
}

const laptop2 = new product3("laptop2", 9000000);
const mouse = new product3("mouse", 150000);
const keyboard = new product3("keyboard", 300000);

console.log(laptop2.showInfo());
console.log(mouse.showInfo());
console.log(keyboard.showInfo());

//contoh method return-5//

class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introduce() {
        return `name: ${this.name}, age: ${this.age}`;
    }
}

const User1 = new User("dinda", 25);
const User2 = new User("adit", 31);

console.log(User1.introduce());
console.log(User2.introduce());