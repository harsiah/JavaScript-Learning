//contoh 1//
class calculator {
    static add(a, b) {
        return a + b;
    }
}

console.log(calculator.add(10, 20));

//contoh 2//
class ShoppingCart {
    static calculateTotal(price, quantity) {
        return price * quantity;
    }
}

const total = ShoppingCart.calculateTotal(15000, 4);
console.log(total);