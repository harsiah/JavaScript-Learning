//public property//

class Cashier {
    constructor(balance) {
        this.balance = balance;
    }
}

const cashier = new Cashier(5000000);
console.log(cashier.balance);
cashier.balance = 1000000;
console.log(cashier.balance);

//private property//

class Cashier {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }
    showBalance() {
        console.log(this.#balance);
    }
}

const cashier = new Cashier(500000);
cashier.showBalance();

//private property//

class bankAccount {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }
    showBalance() {
        console.log(`balance: ${this.#balance}`);
    }
}

const account = new bankAccount(20000000);
account.showBalance();