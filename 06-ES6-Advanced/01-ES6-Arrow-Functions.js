//function biasa //
function greet(name) {
    return `hello, ${name}`;
}

console.log(greet("dinda"));

//function jika menggunakan Arrow//
const greet = (name) => {
    return `hello, ${name}`;
}


console.log(greet("dinda"));

//contoh 3//

const add = (a, b) => a + b;

console.log(add(20, 10));

//contoh 4//

const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));
