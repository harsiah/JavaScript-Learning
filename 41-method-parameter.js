class product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    changePrice(newPrice) {
        this.price = newPrice;
    }
}

const laptop = new product("laptop", 9000000);

laptop.changePrice(8000000);
console.log(laptop.price);