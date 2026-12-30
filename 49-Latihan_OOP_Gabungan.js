// write your code here

class Product {
    #price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    get price() {
        return this.#price;
    }
    set price(newPrice) {
        if (newPrice >= 0) {
            this.#price = newPrice;
        } else {
            console.log("invalid price")
        }
    }
    showInfo() {
        console.log(`product : ${this.name}`);
        console.log(`Price : ${this.price}`);
        
    }

    static calculateDiscount(price, discount) {
        return price - (price * discount / 100);
    }
}
class food extends Product {
    constructor(name, price, expiredDate) {
        super(name, price);
        this.expiredDate = expiredDate;
    }

    showInfo() {
        super.showInfo();
        console.log(`expired date : ${this.expiredDate}`);
    }
}

const milk = new food("milk", 15000, "12 juni 2026");
milk.price = 12000;
milk.showInfo();
console.log(Product.calculateDiscount(milk.price, 10));