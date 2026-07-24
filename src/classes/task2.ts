class Person {
    constructor(
        public name: string,
        private age: number
    ) {}

    introduce() {
        console.log(`${this.name} is ${this.age} years old`);
    }
}

const person = new Person("Umang", 22);

console.log(person.name);

// Compile Error
console.log(person.age);