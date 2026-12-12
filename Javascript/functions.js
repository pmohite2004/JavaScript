//Functions in JavaScript
//function is a block of code that performs a specific task and can be reused multiple times in a program.
// Functions can take input parameters, perform operations, and return output values. 
// They help in organizing code, improving readability, and promoting code reusability.
// Example:
function greet(name) {
    console.log("Hello, " + name + "!");
}
greet("Alice");

//function statement
function a() {
    console.log("This is a function statement");
}
a();

//function expression
var b = function() {
    console.log("This is a function expression");
}
b();

//Function declaration
// function c() {
//     console.log("This is a function declaration");
// }
// c();

//Anonymous function
// function() {
//     console.log("This is an anonymous function");
// }

//Named Function Expression
var c = function namedFunction() {
    console.log("This is a named function expression");
}
c();

//Function Hoisting
// Function hoisting is a behavior in JavaScript where function declarations are moved to the top of their containing scope during the compilation phase. 
// This means that you can call a function before it is defined in the code, and it will still work correctly.
// Example:
hoistedFunction(); // Output: "This function has been hoisted!"

function hoistedFunction() {
    console.log("This function has been hoisted!");
}

//Anonymous Functions
// Anonymous functions are functions that do not have a name. They are often used as arguments to other functions or assigned to variables.
// Example:
var anonymousFunction = function() {
    console.log("This is an anonymous function");
};
anonymousFunction();

//Difference between parameters and arguments
// Parameters are variables that are defined in the function declaration and act as placeholders for the values that will be passed to the function when it is called.
// Arguments are the actual values that are passed to the function when it is called. They are used to provide input to the function and can be of any data type, including numbers, strings, objects, and arrays.
// Example:
function greet(name, greeting) {
    console.log(greeting + ", " + name + "!");
}
greet("Alice", "Hello"); // Output: "Hello, Alice!" 

var b = function(name, greeting) {
    console.log(greeting + ", " + name + "!");
}
b("Alice", "Hello"); // Output: "Hello, Alice!" 

//First-Class Functions
// In JavaScript, functions are first-class citizens, which means that they can be treated like any other value.
// This means that functions can be assigned to variables, passed as arguments to other functions, and returned from other functions. 
// This allows for powerful programming techniques such as higher-order functions, callbacks, and closures. 
//Example:
var firstClassFunction = function() {
    console.log("This is a first-class function");
}
function higherOrderFunction(callback) {
    callback();
}
higherOrderFunction(firstClassFunction);

//in above example, firstClassFunction is a function that is assigned to a variable, and higherOrderFunction is a function that takes another function as an argument and calls it. This demonstrates the concept of first-class functions in JavaScript.
//matlab ki functions ko variables ki tarah treat kiya ja sakta hai, unhe arguments ke roop mein pass kiya ja sakta hai, aur unhe return kiya ja sakta hai.

//Arrow Functions
// Arrow functions are a shorthand syntax for defining functions in JavaScript. They were introduced in ECMAScript 6 (ES6) and provide a more concise way to write functions.
// Arrow functions have a few key differences from traditional function expressions, including:
// 1. They do not have their own this value, but instead inherit it from the surrounding context.
// 2. They cannot be used as constructors and do not have a prototype property.
// 3. They have an implicit return for single-expression functions, which means that the return keyword can be omitted. 
//Example:
var arrowFunction = () => {
    console.log("This is an arrow function");
}
arrowFunction();

//first class functions are nothing but ability to treat functions as first class citizens, which means ki functions ko variables ki tarah treat kiya ja sakta hai, unhe arguments ke roop mein pass kiya ja sakta hai, aur unhe return kiya ja sakta hai.
//the ability to treat functions as first-class citizens is a fundamental concept in JavaScript and is essential for understanding many of the language's features, including higher-order functions, callbacks, and closures.

//First class citizens
// In programming languages, first-class citizens (also known as first-class objects) are entities that can be treated like any other value.
// This means that they can be assigned to variables, passed as arguments to functions, and returned from functions. 
// In JavaScript, functions are first-class citizens, which means that they can be treated like any other value.    

//Ex