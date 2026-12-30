//mengambil nilai private property dengan getter//
//contoh 1//
class BankAccount {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }

    get balance() {
        return this.#balance;
    }
}

const account = new BankAccount(300);
console.log(account.balance);

//contoh 2//

class Product {
    #price;
    constructor(price) {
        this.#price = price;
    }
    get price() {
        return this.#price;
    }
}

const product = new Product(12);
console.log(product.price);

//mengubah nilai private property dengan setter//
//contoh 1//
class Product1 {
    #price;
    constructor(price) {
        this.#price = price;
    }
    get price() {
        return this.#price;
    }
    set price(newPrice) {
        if (newPrice > 0) {
            this.#price = newPrice;
        } else {
            console.log("price must be greater than zero");
        }
    }
}

const product1 = new Product1(100);
product1.price = 200;
console.log(product1.price);

//contoh 2//

class BankAccount {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }
    get balance() {
        return this.#balance;
    }
    set balance(newBalance) {
        if (newBalance >= 0) {
            this.#balance = newBalance;
        } else {
            console.log("this balance invalid");
        }
    }
}

const bankAccount = new BankAccount(100);
bankAccount.balance = 200;
console.log(bankAccount.balance);

//contoh 3 jika invalid//

class BNI {
    #saldo

    constructor(saldo) {
        this.#saldo = saldo;
    }

    get saldo() {
        return this.#saldo;
    }
    set saldo(newSaldo) {
        if (newSaldo >= 0) {
            this.#saldo = newSaldo;
        } else {
            console.log("this saldo invalid");
        }
    }
}
const SaldoBNI = new BNI(5000);
SaldoBNI.saldo = -200;
console.log(SaldoBNI.saldo);

//contoh 4//

// write your code here
class laptop {
    #price;
    constructor(price) {
        this.#price = price;
    }

    get price() {
        return this.#price;
    }

    set price(newPrice) {
        if (newPrice >= 0) {
            this.#price = newPrice;
        } else {
            console.log("invalid price");
        }
    }
}

const Laptop = new laptop(100000);
Laptop.price = 150000;
Laptop.price = -50000;
Laptop.price = 200000;

console.log(Laptop.price);
