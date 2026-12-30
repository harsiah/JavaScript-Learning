//parent class//
class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(`${this.name} sedang makan.`);
    }
}

//child class//
class Dog extends Animal{
    bark() {
        console.log(`${this.name} sedang menggonggong`);
    }
}

const dog = new Dog("Bobby");
dog.eat();
dog.bark();

//constructor inheritance//
class vehicle {
    start() {
        console.log("vehicle start");
    }
}
class car extends vehicle{
    drive() {
        console.log("car is driving")
    }
}

const myCar = new car();
myCar.start();
myCar.drive();