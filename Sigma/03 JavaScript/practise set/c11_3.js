class Human {
    constructor(nm, ag) {
        this.name = nm;
        this.age = ag;
    }

    speak() {
        console.log(`I am a Human. My name is ${this.name}`);
    }
}

class Student extends Human {
    constructor(nm, ag, id) {
        super(nm, ag);
        this.id = id;
    }

    speak() {
        console.log(`I am a Student. My name is ${this.name}. My ID is ${this.id}`);
    }
}

let h = new Human('James', 42);
h.speak();

let s = new Student('Sam', 23, 1006);
s.speak();