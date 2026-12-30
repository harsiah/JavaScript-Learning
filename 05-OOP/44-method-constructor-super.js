//contoh method constructor-1//

class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Anjing extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed
    }
    showInfo() {
        console.log(this.name);
        console.log(this.breed);
    }
}

const anjing = new Anjing("bobby", "golden");
anjing.showInfo();

//contoh method constructor-2//

class person {
    constructor(name) {
        this.name = name;
    }
}

class student extends person {
    constructor(name, universtiy) {
        super(name);
        this.universtiy = universtiy
    }
    introduce() {
        console.log(this.name);
        console.log(this.universtiy);
    }
}

const Student = new student("dinda", "unsia");
Student.introduce();