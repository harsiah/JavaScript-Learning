//contoh 1 //

const user = {
    name: "dinda",
    age: 31,

    introduce() {
        console.log(`Nama saya ${this.name}, umur saya ${this.age} tahun`);
    },

    birthday() {
        this.age++;
    }
};
user.introduce();
user.birthday();

//contoh 2 //

const product = {
    name: "laptop",
    price: 9000000,

    discount() {
        this.price = this.price - 1000000;
    }
};

product.discount();
console.log(product.price);