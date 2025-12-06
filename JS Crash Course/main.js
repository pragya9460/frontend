/*
    JS Crash Course
    1. Different ways to run js code
        1. Using Browser Console
        2. Using Node.js 
            1. node main.js
            2. node main
        3. Using script tag in HTML file, adding console.log in script tag
        4. Using script tag with src attribute pointing to script file in HTML file
    2. Variables
        1. let => Variable scope is block level
        2. const => Constant variable, value cannot be changed
        3. var => Variable scope is function level (not recommended)
    3. Data Types
        1. Primitive Data Types
            1. String => 'Hello', "Hello", `Hello`
            2. Number => 123, 45.67
            3. Boolean => true, false
            4. Undefined => variable declared but not assigned a value
            5. Null => represents no value
            6. Symbol => unique and immutable value
            7. BigInt => represents integers with arbitrary precision
        2. Non-Primitive Data Types
            1. Object => { key: value }
    4. JS is dynamically typed language, meaning variable types are determined at runtime
    5. Operators: 
        1. Arithmetic Operators: +, -, *, /, %, ++, --
        2. Assignment Operators: =, +=, -=, *=, /=
        3. Comparison Operators: ==(Compares value), ===(Compares not just value, but dataType as well), !=, !==, >, <, >=, <=
        4. Logical Operators: &&, ||, !
        5. String Operators: +, +=
        6. Other Operators: , (comma), conditional (ternary) operator
        7. Type Operators: typeof, instanceof
    6. Type Conversion
        1. Implicit Conversion => JS automatically converts one data type to another
        2. Explicit Conversion => Manually converting one data type to another using functions like String(), Number(), Boolean(), partseInt(), parseFloat(), .toString(),  etc.
    7. Nan => Not a Number, result of invalid or undefined mathematical operation
    8. Equality
        1. == => Compares only value, performs type coercion if data types are different
        2. === => Compares both value and data type, no type coercion
        3. Coercion in JavaScript refers to the process of converting a value from one data type to another. This can occur automatically (implicit coercion) or explicitly by the developer (explicit coercion). 
            1. Implicit Coercion Examples:
                1. Arthemetic Operations:
                        let result = 5 + "10"; // "510" (number 5 is coerced to string "5")
                2. Comparison Operations:
                    console.log(1 == "1"); // true (string "1" is coerced to number 1)
                3. Logical Operations:
                        if ("hello") {
                            console.log("This will run"); // "hello" is coerced to true
                        }
            2. Explicit Coercion Examples:
                1. Number(): 
                        let num = Number("123"); // 123
                        let invalidNum = Number("abc"); // NaN
                2. String():
                        let str = String(123); // "123"
                3. Boolean():
                        let bool = Boolean(0); // false
                        let anotherBool = Boolean("hello"); // true
                4. parseInt() and parseFloat():
                        let parsedInt = parseInt("10.5"); // 10
                        let parsedFloat = parseFloat("3.14"); // 3.14
    9. Conditional Statements
        1. if, else if, else
        2. switch
    10. Loops
        1. for
        2. while
        3. do...while
        4. for...in => iterates over enumerable properties of an object, 
        eg:
            for (const key in object) {
                // code block to be executed
            }
        5. for...of => iterates over iterable objects like arrays, strings, etc. 
        eg: 
            for (const element of array) {
                // code block to be executed
            }
    11. Functions
        eg: 
            function functionName(parameters) {
                // code block
            }
    12. Arrow Functions => shorter syntax for writing functions, does not have its own 'this' context. Inline functions.
        eg:
            const functionName = (parameters) => {
                // code block
            }
    13. Scope => determines the accessibility/visibility of variables
        1. Global Scope => variables declared outside any function or block, accessible from anywhere in the code
        2. Local Scope => variables declared within a function or block, accessible only within that function or block


        
    22. Asynchronous JS
        1. Callbacks
        2. Promises
        3. Async/Await
    23. Error Handling
        1. try...catch:
            try {
                // code that may throw an error
            } catch (error) {
                // code to handle the error
            } finally {
                // code that will run regardless of the try/catch result
            }
        2. throw:
            throw new Error("This is an error message");
    24. Modules
    25. JSON: 
        1. JSON.stringify() => converts JS object to JSON string
        2. JSON.parse() => converts JSON string to JS object
    26. DOM Manipulation:
        1. document.getElementById()
        2. document.getElementsByClassName()
        3. document.getElementsByTagName()
        4. document.querySelector()
        5. document.querySelectorAll()
        6. Creating Elements: document.createElement()
        7. Modifying Elements: element.innerHTML, element.style, element.setAttribute()
        8. Appending Elements: parentElement.appendChild(childElement)
        9. Removing Elements: parentElement.removeChild(childElement)
        10. Event Listeners: element.addEventListener(event, function)
        11. The Document Object Model (DOM) defines a standard for accessing documents. The Browser Object Model (BOM) allows JavaScript to "talk to" the browser. In the HTML DOM, the Element object represents an HTML element, like P, DIV, A, TABLE, or any other HTML element.
    27. Events
    28. ES6 Features
        1. let and const
        2. Arrow Functions
        3. Template Literals
        4. Destructuring Assignment
        5. Default Parameters
        6. Spread and Rest Operators
        7. Classes
        8. Modules
        9. Promises
        10. Enhanced Object Literals
        11. for...of Loop
        12. Maps and Sets
        13. Symbols
        14. Iterators and Generators
        15. Block-Scoped Functions
        16. Tail Call Optimization
        17. Binary and Octal Literals
*/

console.log("Hello, JS Crash Course!");
// let name = "John Doe";   
// console.log("Name:", name);

// let age = 30;
// console.log("Age:", age);

// const name = undefined;
// console.log("Name:", name);

// const place = null;
// console.log("Place:", place);

// const person = {
//     name: "Alice",
//     age: 25,
//     isStudent: true
// };
// console.log("Person:", person);
// console.log("Person Name:", person.name);
// console.log("Person Age:", person.age);
// console.log("Is Person Student?:", person.isStudent);

// const oddNumbers = [1, 3, 5, 7, 9];
// console.log("Odd Numbers:", oddNumbers);
// console.log("First Odd Number:", oddNumbers[0]);
// console.log("Length of Odd Numbers Array:", oddNumbers.length);

// let a = 10; // number
// a = "10"; // string
// a = true; // boolean
// console.log("Dynamic Typing Example, a:", a);

// function add(x, y) {
//     return x + y;
// }
// console.log("Addition using function:", add(5, 10));

// const arrowSum = (x, y) => x + y;
// // const arrowSum = (x, y) => {
// //     return x + y;
// // }
// console.log("Addition using arrow function:", arrowSum(15, 25));

// const addFive = num => num + 5;
// console.log("Add five using single parameter arrow function:", addFive(10));

