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