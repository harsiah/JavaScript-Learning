//contoh method overriding-1//

class animal {
    makeSound() {
        console.log("animal make a sound");
    }
}

class Dog extends animal{
    makeSound() {
        console.log("dog barks");
    }
}

const Animal = new animal();
const dog = new Dog();

Animal.makeSound();
dog.makeSound();

//contoh method overriding-2//
class vehicle {
    start() {
        console.log("vehicle is starting");
    }
}

class car extends vehicle {
    start() {
        console.log("car engine is starting");
    }
}

const Vehicle = new vehicle();
const Car = new car();

Vehicle.start();
Car.start();

//contoh method super+overriding-3//

class Employee {
    work() {
        console.log("employe is working");
    }
}

class Programmer extends Employee {
    work() {
        super.work();
        console.log("prgramming is writting code");
    }
}

const programmer = new Programmer();

programmer.work();

//contoh method Inheritance+overriding-4//

class User {
    constructor(name) {
        this.name = name;
    }
    introduce() {
        console.log(`my name is ${this.name}`);
    }
}

class Student extends User {
    constructor(name, university) {
        super(name);
        this.university = university;
    }
    introduce() {
        super.introduce();
        console.log(`i study at ${this.university}`);
    }
}

const student = new Student("Dinda", "UNSIA");
student.introduce();

//contoh method gabungan//

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    showInfo() {
        console.log(`product: ${this.name}`);
        console.log(`price: ${this.price}`);
    }
}

class Food extends Product {
    constructor(name, price, expireDate) {
        super(name, price);
        this.expireDate = expireDate;
    }
    showInfo() {
        super.showInfo();
        console.log(`expire date : ${this.expireDate}`);
    }
}
const food = new Food("Mie goreng", 3500, "30 june 2028");
food.showInfo();