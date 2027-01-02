//contoh 1//

const calculateTotal = (...price) => {
    return price.reduce((total, price) => total + price, 0);
};

console.log(calculateTotal(10000, 20000, 30000));

//contoh 2//
const calculateSum = (...numbers) => {
    return numbers.reduce((total, number) => total + number, 0);
};

console.log(calculateSum(10, 20, 30, 40));

