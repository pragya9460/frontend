# ADVANCED JS TOPICS

## 1. Nested Functions's Scope
Functions defined inside other functions. Inner function has access to variables of outer function.

## 2. Closures
A closure is the combination of a function bundles together with references to it surrounding state (the lexical environment). Closured are created every time a function is created, at function creation time.
In Simple terms: In JavaScript, when we return a function from another function, we are effectively returning a combination of the function defination along with the functions's scope. This would let the function definition have an associated persistent memory which could hold on to live data between executions. That combination of the function & it's scope chain is what is called a closure.

## 3. Function Currying
Currying is a process in functional programming in which we transform a function with multiple arguments into a sequence of nesting functions that take one argument at a time.
`function f(a, b, c)` is tranformed into `f(a)(b)(c)`. It doesn't call the function, it just transforms it.

eg: Check reusable tax calulator:
1.  Without currying:
    ```javascript
    function calculatePrice(price, tax) {
        return price + price * tax;
    }

    console.log(calculatePrice(100, 0.18)); // 118
    ```
2.  With currying:
    ```javascript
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
    ```

## 4. `this` keyword
The JS `this` keyword which is used in a function, refers to the object it belongs to. It makes functions reusable by letting you decide the object value. `this` value is determined entirely by how a function is called. How to determine `this` value:
1.  Implicit Binding
2.  Explicit Binding
3.  `new` Binding
4.  Default Binding
=> order of precedence: `new` > `explicit` > `implicit` > `default`

## 5. Prototypes
Every JS object has a prototype. A prototype is also an object. All JS objects inherit their properties and methods from their prototype.

## 6. Prototypal Inheritance
Prototypal Inheritance is a feature in JS used to add methods and properties in objects. It is a method by which an object can inherit the properties and methods of another object.

## 7. Class
Classes are a template for creating objects. They encapsulate data with code to work on that data. Classes in JS are built on prototypes but also have some syntax and semantics that are not shared with ES5 class-based inheritance.

## 8. Iterables and Iterators
An **iterable** is an object that can be iterated over (looped through) using constructs like `for...of` loop. An object is considered iterable if it implements the `@@iterator` method, which is available via the `Symbol.iterator` property.
An **iterator** is an object that provides a way to access elements of an iterable one at a time, using the `next()` method which returns an object with two properties: `value` (the next value) and `done` (a boolean indicating if the end has been reached).

**Why?**
1.  Difficulty in accessing element
2.  Difficult to manage iteration on the data for various types of data structures

There was a need to iterate over various data structures in a new way that abstraces away the complexity of accessing elements one by one and was at the same time uniform across the different data structures. This led to the introduction of Iterables and Iterators in ES6.

**Built-in Iterables in JS:**
1.  Arrays
2.  Strings
3.  Maps
4.  Sets

**Custom Iterables:**
To create a custom iterable, we need to implement the `@@iterator` method by defining a method with the key `Symbol.iterator`. This method should return an iterator object that has a `next()` method.
```javascript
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
```

**Keypoints:**
1.  An object which implements iterable protocol is called an **iterable**.
2.  For an object to be an iterable it must implement a method at the key `[Symbol.iterator]`.
3.  That method should not accept any argument and should return an object which confirms to the **iterator protocol**.
4.  The iterator protocol decides whether an object is an **iterator**.
5.  The object must have a `next()` method which returns an object with two properties: `value` and `done`.
6.  `value`: which give the current element
7.  `done`: which is a boolean indicating whether or not there are any more elements that could be iterated over.

## 9. Generators
Generator are special class or function that simplify the task of writing iterators. A generator is defined using `function*` syntax. When called, a generator function does not execute its body immediately; instead, it returns a generator object that conforms to both the iterable and iterator protocols. The generator function can `yield` multiple values over time, pausing its execution between each `yield` and resuming from where it left off when `next()` is called on the generator object.

**Example:**
```javascript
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
```
