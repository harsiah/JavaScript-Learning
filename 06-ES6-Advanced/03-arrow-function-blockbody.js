//contoh 1//
const calculate = (a, b) => {
    const result = a + b;
    return result;
}

console.log(calculate(3, 4));

//contoh 2//
const calculateDiscount = (price, discount) => {
    const discountAmmount = price * discount / 100;
    const finalPrice = price - discountAmmount;
    return finalPrice;
}

console.log(calculateDiscount(200000, 10));