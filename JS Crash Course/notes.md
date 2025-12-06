# JS Crash Course

## 1. Different ways to run js code
1.  Using Browser Console
2.  Using Node.js
    -   `node main.js`
    -   `node main`
3.  Using `<script>` tag in HTML file, adding `console.log` in script tag
4.  Using `<script>` tag with `src` attribute pointing to script file in HTML file

## 2. Variables
1.  `let` => Variable scope is block level
2.  `const` => Constant variable, value cannot be changed
3.  `var` => Variable scope is function level (not recommended)

## 3. Data Types
1.  **Primitive Data Types**
    1.  `String` => `'Hello'`, `"Hello"`, `` `Hello` ``
    2.  `Number` => `123`, `45.67`
    3.  `Boolean` => `true`, `false`
    4.  `Undefined` => variable declared but not assigned a value
    5.  `Null` => represents no value
    6.  `Symbol` => unique and immutable value
    7.  `BigInt` => represents integers with arbitrary precision
2.  **Non-Primitive Data Types**
    1.  `Object` => `{ key: value }`

## 4. JS is dynamically typed language, meaning variable types are determined at runtime

## 5. Operators:
1.  **Arithmetic Operators**: `+`, `-`, `*`, `/`, `%`, `++`, `--`
2.  **Assignment Operators**: `=`, `+=`, `-=`, `*=`, `/=`
3.  **Comparison Operators**: `==`(Compares value), `===`(Compares not just value, but dataType as well), `!=`, `!==`, `>`, `<`, `>=`, `<=`
4.  **Logical Operators**: `&&`, `||`, `!`
5.  **String Operators**: `+`, `+=`
6.  **Other Operators**: `,` (comma), conditional (ternary) operator
7.  **Type Operators**: `typeof`, `instanceof`

## 6. Type Conversion
1.  **Implicit Conversion** => JS automatically converts one data type to another
2.  **Explicit Conversion** => Manually converting one data type to another using functions like `String()`, `Number()`, `Boolean()`, `partseInt()`, `parseFloat()`, `.toString()`, etc.

## 7. Nan => Not a Number, result of invalid or undefined mathematical operation

## 8. Equality
1.  `==` => Compares only value, performs type coercion if data types are different
2.  `===` => Compares both value and data type, no type coercion
3.  **Coercion** in JavaScript refers to the process of converting a value from one data type to another. This can occur automatically (implicit coercion) or explicitly by the developer (explicit coercion).
    1.  **Implicit Coercion Examples**:
        1.  Arthemetic Operations:
            ```javascript
            let result = 5 + "10"; // "510" (number 5 is coerced to string "5")
            ```
        2.  Comparison Operations:
            ```javascript
            console.log(1 == "1"); // true (string "1" is coerced to number 1)
            ```
        3.  Logical Operations:
            ```javascript
            if ("hello") {
                console.log("This will run"); // "hello" is coerced to true
            }
            ```
    2.  **Explicit Coercion Examples**:
        1.  `Number()`:
            ```javascript
            let num = Number("123"); // 123
            let invalidNum = Number("abc"); // NaN
            ```
        2.  `String()`:
            ```javascript
            let str = String(123); // "123"
            ```
        3.  `Boolean()`:
            ```javascript
            let bool = Boolean(0); // false
            let anotherBool = Boolean("hello"); // true
            ```
        4.  `parseInt()` and `parseFloat()`:
            ```javascript
            let parsedInt = parseInt("10.5"); // 10
            let parsedFloat = parseFloat("3.14"); // 3.14
            ```

## 9. Conditional Statements
1.  `if, else if, else`
2.  `switch`

## 10. Loops
1.  `for`
2.  `while`
3.  `do...while`
4.  `for...in` => iterates over enumerable properties of an object,
    eg:
    ```javascript
    for (const key in object) {
        // code block to be executed
    }
    ```
5.  `for...of` => iterates over iterable objects like arrays, strings, etc.
    eg:
    ```javascript
    for (const element of array) {
        // code block to be executed
    }
    ```

## 11. Functions
eg:
```javascript
function functionName(parameters) {
    // code block
}
```

## 12. Arrow Functions => shorter syntax for writing functions, does not have its own 'this' context. Inline functions.
eg:
```javascript
const functionName = (parameters) => {
    // code block
}
```

## 13. Scope => determines the accessibility/visibility of variables
1.  **Global Scope** => variables declared outside any function or block, accessible from anywhere in the code
2.  **Local Scope** => variables declared within a function or block, accessible only within that function or block
## 14. Hoisting => JavaScript's default behavior of moving declarations to the top
1.  Variable Hoisting:
    1.  `var` declarations are hoisted and initialized with `undefined`
    2.  `let` and `const` declarations are hoisted but not initialized
2.  Function Hoisting:
    1.  Function declarations are hoisted completely
    2.  Function expressions are not hoisted            

