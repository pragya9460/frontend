/*
Topics Covered ES6(ECMO Script 6 2015) Modern JavaScript:
    1. var, let and const
        1. When you declare a variable with var, it is function-scoped or globally-scoped if declared outside a function. Variables declared with var are hoisted to the top of their scope and can be re-declared and updated. That's where let comes in.
        2. So in ES6, we have let and const which is block-scoped.
        3. So use var only if you need to support very old browsers. Otherwise, always use let and const.
        4. Use const by default, unless you know the variable's value will change, then use let.
        5. Example:
            function sayHelloWithVar() {
                for(var i = 0; i < 5; i++) {
                    console.log(i); 
                }
                console.log(i); // This will log 5, because var is function-scoped
            }

            sayHelloWithVar();

            function sayHelloWithLet() {
                for(let i = 0; i < 5; i++) {
                    console.log(i); 
                }
                console.log(i); // This will log an error, because let is block-scoped
            }

            sayHelloWithLet();

            'use strict'; // Enable strict mode
            const person = {
                name: 'John',
                age: 30,
                walk: function() { 
                    console.log(this);
                }
            }

            person.walk();

            const walk = person.walk;
            console.log(walk); // This will log undefined in strict mode or the global object in non-strict mode
            walk(); // This will log undefined in strict mode or the global object in non-strict mode


            const person = {
                name: 'John',
                walk() {
                    console.log(this);
                }
            }

            const walk = person.walk.bind(person); // bind returns a new function
            walk(); // Logs the person object
    2. Objects: 
        1. Objects in JS is collection of key-value pairs. In ES6, we have shorthand syntax for defining object properties and methods.
        2. Within an object there can be variables and functions. Functions inside objects are called methods.
        3. For methods, you can omit the function keyword.
        4. Properties of an object can be fetched using dot notation or bracket notation.
        Example:
            const person = {
                name: 'John',
                age: 30,
                walk: function() {}, // old way
                talk() {} // ES6 way
                eat() {}
            }

            person.talk();
            person['name'] = 'Doe';
            person.age = 31;
            const targetMember = 'name';
            person[targetMember] = 'Smith';
        5. To add methods definition of an object outside the object, you can use the following syntax:
            person.eat = function() {
                console.log('Eating');
            }
            person.eat();
    3. this: 
        1. In JS, this always refer to the reference of the object that is calling the method.
        2. The value of this is determined at runtime based on how the function is called.
        3. In the global context, this refers to the global object (window in browsers).
        4. In a method, this refers to the object that owns the method.
        5. When a function is called without an object context, this refers to the global object (or undefined in strict mode).
        6. Strict mode: A mode to exectue JS code in a more protected way. It helps to catch common coding mistakes and "unsafe" actions such as defining global variables accidentally.
            You can enable strict mode by adding 'use strict'; at the beginning of a script or function.  
    4. Binding this:   
        1. To solve the problem of losing the context of this, we can use bind, call and apply methods.
        2. bind: Creates a new function that, when called, has its this keyword set to the provided value.
        3. call: Calls a function with a given this value and arguments provided individually.
        4. apply: Calls a function with a given this value and arguments provided as an array.
        5. In JS functions are objects, so they have methods like bind, call and apply.
        6. Example:
            const person = {
                name: 'John',
                walk() {
                    console.log(this);
                }
            }

            const walk = person.walk.bind(person); // bind returns a new function
            walk(); // Logs the person object
    5. Arrow Functions:
        1. Old way of defining functions:
            const square = function(number) {
                return number * number;
            }
        2. ES6 way of defining functions using arrow syntax:
            const square = (number) => {
                return number * number;
            }
        3. If the function has only one parameter, you can omit the parentheses:
            const square = number => {
                return number * number;
            }
        4. If the function body has only one expression, you can omit the curly braces and the return keyword:
            const square = number => number * number;
            console.log(square(5)); // 25
        5. If the function has no parameters, you must use empty parentheses:
            const sayHello = () => console.log('Hello');
        6. Arrow functions do not have their own this context. They inherit this from the surrounding lexical context.
        7. Example: Where this arrow functions are really useful: 
        Example:
            const jobs = [
                {id: 1, isActive: true},
                {id: 2, isActive: true},
                {id: 3, isActive: false}
            ];

            // Old way
            // const activeJobs = jobs.filter(function(job) {
            //     return job.isActive;
            // });

            // ES6 way
            const activeJobs = jobs.filter(job => job.isActive);

            console.log(activeJobs);
    6. Arrow function & this:
        1. Arrow function don't rebind this. They capture the this value of the enclosing context where they are defined.
        2. So when we use this inside callback functions, eg: setTimeout, logging this will not refer to the expected object. It will log window object in browsers.
        3. So to solve this problem in old JS, we used to create a variable that stores the reference of this outside the callback function, and then use that variable inside the callback function.
        Example:
            const person = {
                talk() {
                    var self = this; // store the reference of this
                    setTimeout(function() {
                        console.log('this', self); // logs window object
                    }, 1000);
                }
            }
            person.talk();
        4. But to simply solve in problem in ES6, we can use arrow functions. Arrow functions capture the this value of the enclosing context.
        Example:
            const person = {
                talk() {
                    setTimeout(() => {
                        console.log('this', this); // logs the person object
                    }, 1000);
                }
            }
            person.talk();  
    7. Array.map() and Array.filter():
        1. map(): 
            1. Creates a new array populated with the results of calling a provided function on every element in the calling array.
            2. In react we use map a lot to render lists of items.
            Example:
                const colors = ['red', 'green', 'blue'];

                // Old way
                // const items = [];
                // for(let i = 0; i < colors.length; i++) {
                //     items.push('<li>' + colors[i] + '</li>');
                // }

                // or another old way
                // const items = colors.map(function(color) {
                //     return '<li>' + color + '</li>';
                // });

                // ES6 way
                const items = colors.map(color => '<li>' + color + '</li>');
            3. With ES6 template literals, we can make it even cleaner: Using backticks (` `)
                const items = colors.map(color => `<li>${color}</li>`);
                console.log(items);
        2. filter(): Creates a new array with all elements that pass the test implemented by the provided function.
        Example:
            const colors = ['red', 'green', 'blue'];

            // Old way
            // const filteredColors = colors.filter(function(color) {
            //     return color === 'red';
            // });

            // ES6 way
            const filteredColors = colors.filter(color => color === 'red');
            console.log(filteredColors);
    7. Object Destructuring:
        1. One of the modern JS feature that you will see a lot in react applications.
        2. It is a syntax that allows you to extract properties from objects and bind them to variables.
        Example:
            const address = {
                street: '123 Main St',
                city: 'New York',
                country: 'USA'
            };

            // Old way
            const street = address.street;
            const city = address.city;
            const country = address.country;

            // ES6 way - Object Destructuring
            const { street, city, country } = address;

            console.log(street);
            console.log(city);
            console.log(country);
        3. You can also rename the variables while destructuring:
            const { street: st, city: ct, country: cn } = address;
        4. You can provide default values while destructuring:
            const { street, city, country = 'USA' } = address;
        5. You can destructure nested objects as well:
            const person = {
                name: 'John',
                address: {
                    street: '123 Main St',
                    city: 'New York'
                }
            };

            const { name, address: { street, city } } = person;
        6. You don't need to destructure all properties. You can pick and choose the ones you need.
            const { street } = address;
    8. Spread Operator:
        1. Use quite a lot in modern JS and React.
        2. The spread operator (...) allows you to spread the elements of an array or the properties of an object into another array or object.
        Example:
            const first = [1, 2, 3];
            const second = [4, 5, 6];

            // Old way
            const combined = first.concat(second);
            console.log(combined);

            // ES6 way - Spread Operator
            const combinedES6 = [...first, ...second];  
            console.log(combinedES6);
        3. You can concatenate more items in between:
            const combinedWithExtra = [...first, 'a', 'b', ...second, 'c'];
            console.log(combinedWithExtra);
        4.You can also use the spread operator to copy arrays or objects:
            const copyOfFirst = [...first];
            const copyOfAddress = {...address};
        5. You can use the spread operator to merge objects:
            const address1 = { street: '123 Main St', city: 'New York' };
            const address2 = { country: 'USA', zip: '10001' };

            const mergedAddress = { ...address1, ...address2 };
        6. In above example, we can add more properties while merging:
            const mergedAddressWithExtra = { ...address1, state: 'NY', ...address2 };
    9. Classes:
        1. Classes are a template for creating objects. They encapsulate data with code to work on that data.
        2. Classes in JS are syntactical sugar over the existing prototype-based inheritance.
        3. You can define a class using the class keyword.
        Example:
            class Person {
                constructor(name, age) {
                    // this represents the reference to the current object
                    this.name = name;
                    this.age = age;
                }

                walk() {
                    console.log(`${this.name} is walking`);
                }

                talk() {
                    console.log(`${this.name} is talking`);
                }
            }

            const person1 = new Person('John', 30);
            person1.walk();
            person1.talk();
        4. You can create subclasses using the extends keyword.
        Example:
            class Employee extends Person {
                constructor(name, age, jobTitle) {
                    super(name, age); // call the parent class constructor
                    this.jobTitle = jobTitle;
                }

                work() {
                    console.log(`${this.name} is working as a ${this.jobTitle}`);
                }
            }

            const employee1 = new Employee('Jane', 28, 'Developer');
            employee1.walk();
            employee1.talk();
            employee1.work();   
        5. You can add static methods to classes using the static keyword.
        Example:
            class MathUtil {
                static square(number) {
                    return number * number;
                }
            }

            console.log(MathUtil.square(5)); // 25  
        6. You can use getters and setters to define computed properties.
        Example:
            class Rectangle {
                constructor(width, height) {
                    this.width = width;
                    this.height = height;
                }

                get area() {
                    return this.width * this.height;
                }
            }

            const rect = new Rectangle(10, 5);
            console.log(rect.area); // 50       
    10. Inheritance:
        1. Inheritance is a mechanism where one class can inherit properties and methods from another class.
        2. In JS, we use the extends keyword to create a subclass that inherits from a parent class.
        3. The subclass can override methods from the parent class and add its own methods.
        4. Use the super keyword to call the parent class constructor and methods.
        Example:
            class Person {
                constructor(name) {
                    this.name = name;
                }
                
                walk() {
                    console.log(`${this.name} is walking`);
                }
            }
            
            class Teacher extends Person {
                teach() {
                    console.log(`${this.name} is teaching`);
                }
            }
            
            const teacher1 = new Teacher('Mr. Smith');
            teacher1.walk(); // Inherited from Person
            teacher1.teach(); // Defined in Teacher
        5. Now if we want to add more properties to the Teacher class, we can do that by defining a constructor in the Teacher class and calling the parent constructor using super.
        Example:
            class Teacher extends Person {
                constructor(name, subject) {
                    super(name); // call the parent class constructor   
                    this.subject = subject;
                }

                teach() {
                    console.log(`${this.name} is teaching ${this.subject}`);
                }
            }
            const teacher1 = new Teacher('Mr. Smith', 'Math');
            teacher1.walk(); // Inherited from Person
            teacher1.teach(); // Defined in Teacher
        6. *** Whenever we create a new component in React, we should have that component extend the base component that is defined in React library. This is how inheritance works in React, beacause in react base component we have bunch of methods that we need to use in our custom components.
    11. Modules: 
        1. Modules are reusable pieces of code that can be exported from one file and imported into another file.
        2. In old JS, we used to use Immediately Invoked Function Expressions (IIFE) or module patterns to create modules. As we don't have native module support in old JS. Which was quite clunky and not very efficient as all code was bundled into a single file.
        3. So let's modularize our code using ES6 modules. Will create new files named person.js and teacher.js for this.
        4. Each file will represent a module.
        5. We will export the classes from these files and import them in main.js file.
        6. This way we can keep our code organized and maintainable.
        7. Modules also help in code reusability and separation of concerns.
        8. Each module can have its own scope, so variables and functions defined in one module won't conflict with those in another module. They are private to that module unless explicitly exported.
        9. This is especially useful in large applications where you want to avoid naming collisions.
       10. Modules can also be lazy-loaded, meaning they are only loaded when needed, which can improve the performance of your application.
       11. In modern web development, module bundlers like Webpack or tools like Babel are often used to bundle and transpile ES6 modules for compatibility with older browsers.
       12. In ES6, we use the export and import keywords to work with modules.
            1. export: Used to export functions, objects, or primitive values from a module so they can be used in other modules.
                1. We can either export multiple things from a module using named exports before class or function keyword.
                    example:
                        // person.js
                        export class Person {
                2. Or we can export all class & functions of a file at the end using export keyword.
                    example:
                        // person.js
                        class Person {
                        function greet() {}

                        export { Person, greet }; // named exports
            2. import: Used to import functions, objects, or primitive values from other modules.
    12. Named and Default Exports:
        1. Named Exports: 
            1. You can have multiple named exports(either class or functions) in a module. When importing, you need to use the same names as the exported ones and wrap them in curly braces.
            2. Named -> import { ... } from '';
        2. Default Exports: 
            1. A module can have only one default export. When importing a default export, you can choose any name for it and you don't need to use curly braces.
            2. *** In JS classes are also objects, it's syntactical sugar over prototype-based inheritance. So we can export classes as named exports or default exports.
            3. So for default exports, we use the default keyword while exporting and while importing we don't need to use curly braces.
            4. Default -> import ... from '';
        3. It is also possible that module has both named exports and a default export.
        Example:
            // we use ./ to specify our own modules
            import Teacher, {greet} from './teacher.js';
            // but for built-in modules or third-party modules/libraries, we don't use ./
            // so react is default export from 'react' module and Component is named export 
            import React, { Component } from 'react';
        4. We always import component from react library as 99% of time it has all the functionality we need to create our own custom react components.
*/

// const jobs = [
//     {id: 1, isActive: true},
//     {id: 2, isActive: true},
//     {id: 3, isActive: false}
// ];

// // Old way
// // const activeJobs = jobs.filter(function(job) {
// //     return job.isActive;
// // });

// // ES6 way
// const activeJobs = jobs.filter(job => job.isActive);

// console.log(activeJobs);

// ----------------------------------

// const colors = ['red', 'green', 'blue'];

// colors.map(color => `<li>${color}</li>`);
// console.log(colors);

// ----------------------------------

// const address = {
//     street: '123 Main St',
//     city: 'New York',
//     country: 'USA'
// };

// Old way
// const street = address.street;
// const city = address.city;
// const country = address.country;

// ES6 way - Object Destructuring
// const { street, city, country } = address;
// console.log(street);
// console.log(city);
// console.log(country);

// ----------------------------------

// const first = [1, 2, 3];
// const second = [4, 5, 6];

// // Old way
// const combined = first.concat(second);
// console.log(combined);

// // ES6 way - Spread Operator
// const combinedES6 = [...first, 'a',  ...second, 'c'];
// console.log(combinedES6);

// ----------------------------------

// we use ./ to specify our own modules
// import Teacher, {greet} from './teacher.js';
// // but for built-in modules or third-party modules/libraries, we don't use ./
// // so react is default export from 'react' module and Component is named export 
// import React, { Component } from 'react';

// const teacher1 = new Teacher('Mr. Smith', 'Math');
// teacher1.walk(); // Inherited from Person
// teacher1.teach(); // Defined in Teacher
// greet(teacher1);

// ------------------ 