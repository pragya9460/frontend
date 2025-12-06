/*
    ADVANCED JS TOPICS
    1. Nested Functions's Scope => Functions defined inside other functions. Inner function has access to variables of outer function.
    2. Closures => A closure is the combination of a function bundles together with references to it surrounding state (the lexical environment). Closured are created every time a function is created, at function creation time. 
    In Simple terms: In JavaScript, when we return a function from another function, we are effectively returning a combination of the function defination along with the functions's scope. This would let the function definition have an associated persistent memory which could hold on to live data between executions. That combination of the function & it's scope chain is what is called a closure.
    3. Function Currying => Currying is a process in functional programming in which we transform a function with multiple arguments into a sequence of nesting functions that take one argument at a time.
    function f(a, b, c) is tranformed into f(a)(b)(c). It doesn't call the function, it just transforms it. 
    eg: Check reusable tax calulator:
    1. Without currying: 
        function calculatePrice(price, tax) {
            return price + price * tax;
        }

        console.log(calculatePrice(100, 0.18)); // 118
    2. With currying:
        function addTax(tax) {
            return function(price) {
                return price + price * tax;
            };
        }

        // create a reusable 18% tax function
        const gst18 = addTax(0.18);

        console.log(gst18(100)); // 118
        console.log(gst18(500)); // 590
        console.log(gst18(1200)); // 1416

    4. this keyword => The JS this keyword which is used in a function, refers to the object it belongs to. It makes functions reusable by letting you decide the object value. this value is determined entirely by how a function is called. How to determine this value:
        1. Implicit Binding
        2. Explicit Binding
        3. new Binding
        4. Default Binding
    => order of precedence: new > explicit > implicit > default
    5. Prototypes => Every JS object has a prototype. A prototype is also an object. All JS objects inherit their properties and methods from their prototype. 
    6. Prtotypal Inheritance => Prototypal Inheritance is a feature in JS used to add methods and properties in objects. It is a method by which an object can inherit the properties and methods of another object.
    7. Class => Classes are a template for creating objects. They encapsulate data with code to work on that data. Classes in JS are built on prototypes but also have some syntax and semantics that are not shared with ES5 class-based inheritance. 
    8. Iterables and Iterators => 
        An iterable is an object that can be iterated over (looped through) using constructs like for...of loop. An object is considered iterable if it implements the @@iterator method, which is available via the Symbol.iterator property. 
        An iterator is an object that provides a way to access elements of an iterable one at a time, using the next() method which returns an object with two properties: value (the next value) and done (a boolean indicating if the end has been reached).
    Why? 
        1. Difficulty in accessing element
        2. Difficult to manage iteration on the data for various types of data structures
    There was a need to iterate over various data structures in a new way that abstraces away the complexity of accessing elements one by one and was at the same time uniform across the different data structures. This led to the introduction of Iterables and Iterators in ES6.
    Built-in Iterables in JS:
        1. Arrays
        2. Strings
        3. Maps
        4. Sets
    Custom Iterables:
        To create a custom iterable, we need to implement the @@iterator method by defining a method with the key Symbol.iterator. This method should return an iterator object that has a next() method.
        const obj = {
            [Symbol.iterator]: function() {
                let step = 0;
                const iterator = {
                    next: function() {
                        step++;
                        if (step === 1) {
                            return { value: 'Hello', done: false };
                        } else if (step === 2) {
                            return { value: 'World', done: false };
                        } else {
                            return { value: undefined, done: true };
                        }   
                    }
                }
                return iterator;
            }
        };

        for (const word of obj) {
            console.log(word);
        }
    Keypoints:
        1. An object which implements iterable protocol is called an iterable.
        2. For an object to be an iterable it must implement a method at the key [Symbol.iterator].
        3. That method should not accept any argument and should return an object which confirms to the iterator protocol.
        4. The iterator protocol decides whether an object is an iterator.
        5. The object must have a next() method which returns an object with two properties: value and done.
        6. value: which give the current element
        7. done: which is a boolean indicating whether or not there are any more elements that could be iterated over.
    9. Generators => Generator are special class or function that simplify the task of writing iterators. A generator is defined using function* syntax. When called, a generator function does not execute its body immediately; instead, it returns a generator object that conforms to both the iterable and iterator protocols. The generator function can yield multiple values over time, pausing its execution between each yield and resuming from where it left off when next() is called on the generator object.
    Example:
        function normalFunction() {
            console.log("Hello");
            console.log("World");
        }

        normalFunction();
        normalFunction();

        function* generatorFunction() {
            yield "Hello";
            yield "World";
        }

        const generatorObject = generatorFunction();

        for(const word of generatorObject) {
            console.log(word);
        }
*/

// let a = 10

// function outer () {
//     let b = 20;
    
//     function inner () {
//         let c = 30;
//         console.log("Inner Function:", a, b, c);
//     }
//     inner();
// }
// outer();

// function outer() {
//     let counter = 0;
//     function inner() {
//         counter++;
//         console.log(counter);
//     }
//     return inner;
// }
// const fn = outer();
// fn();
// fn();

// function sum(a, b, c) {
//     return a + b + c;
// }

// console.log("Sum:", sum(2, 3, 5));

// // sum(a, b, c) => sum(a)(b)(c)

// function curriedSum(a) {
//     return function(b) {
//         return function(c) {
//             return a + b + c;
//         }
//     }
// }
// console.log("Curried Sum:", curriedSum(2)(3)(5));

// // Passing function as argument

// function curry(fn) {
//     return function(a) {
//         return function(b) {
//             return function(c) {
//                 return fn(a, b, c);
//             }
//         }
//     }
// }   

// const curriedSum2 = curry(sum);
// console.log("Curried Sum using curry function:", curriedSum2(2)(3)(5));


// const add = curriedSum2(2);
// const add2 = add(3);
// const add3 = add2(5);
// console.log("Step by Step Curried Sum:", add3);

// function sayMyName(name) {
//     console.log(`My Name is ${name}`);
// }

// sayMyName('John');
// sayMyName('Doe');

// 1. Implicit Binding
// const person = {
//     name: 'Vishwas',
//     sayMyName: function() {
//         console.log(`My name is ${this.name}`);
//     }
// }

// person.sayMyName();

// // 2. Explicit Binding
// const anotherPerson = {
//     name: 'John'
// };
// function sayMyName() {
//     console.log(`My name is ${this.name}`);
// }

// sayMyName.call(anotherPerson);

// // 3. new Binding
// function Person(name) {
//     this.name = name;
// }

// const p1 = new Person('Alice');
// const p2 = new Person('Bob');

// console.log(p1.name);
// console.log(p2.name);

// // 4. Default Binding
// function sayMyName() {
//     console.log(`My name is ${this.name}`);
// }

// global.name = 'Default Name';
// sayMyName();

// function Person(fName, lName) {
//     this.firstName = fName;
//     this.lastName = lName;
// }
// Person.prototype.getFullName = function() {
//     return this.firstName + ' ' + this.lastName;
// }
// function SuperHero(fName, lName) {
//     Person.call(this, fName, lName);
//     this.isSuperHero = true;
// }
// SuperHero.prototype.fightCrime = function() {
//     console.log("Fighting Crime");
// }

// SuperHero.prototype = Object.create(Person.prototype); // Inherit Person prototype methods
// SuperHero.prototype.constructor = SuperHero; // Set constructor to SuperHero
// const batman = new SuperHero('Bruce', 'Wayne');

// console.log("Batman Full Name:", batman.getFullName());

// const person1 = new Person('Alice', 'Smith');
// const person2 = new Person('Bob', 'Johnson');

// console.log("Person 1 Full Name:", person1.getFullName());
// console.log("Person 2 Full Name:", person2.getFullName());

// class Person {
//     constructor(fName, lName) {
//         this.firstName = fName;
//         this.lastName = lName;
//     }
    
//     sayMyName() {
//         return this.firstName + ' ' + this.lastName;
//     }
// }

// const person = new Person('Clark', 'Kent');
// console.log("Person Name using Class:", person.sayMyName());

// class SuperHero extends Person {
//     constructor(fName, lName) {
//         super(fName, lName);
//         this.isSuperHero = true;
//     }

//     fightCrime() {
//         console.log("Fighting Crime");
//     }
// }

// const superHero = new SuperHero('Diana', 'Prince');
// console.log("SuperHero Name using Class:", superHero.sayMyName());
// superHero.fightCrime();