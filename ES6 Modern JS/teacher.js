import { Person } from './person.js';

export function greet(person) {
    console.log(`Hello, ${person.name}!`);
}
export default class Teacher extends Person {
    constructor(name, subject) {
        super(name); // call the parent class constructor
        this.subject = subject;
    }

    teach() {
        console.log(`${this.name} is teaching ${this.subject}`);
    }
}