// function x() {
//     for(let i=1; i<=5; i++) {
//         setTimeout(function (){
//             console.log(i);
//         },i*1000);
//     }
//     console.log("This is the end of the function");
// }
// x();

//Closures in JavaScript
// A closure is a function that has access to its own scope, the outer function's scope, and the global scope.
// Closures are created whenever a function is defined inside another function, allowing the inner function to access variables from the outer function even after the outer function has finished executing.
// Closures are useful for data privacy, maintaining state, and creating factory functions.
//closure is the combination of a function and the lexical environment within which that function was declared.
//This environment consists of any local variables that were in-scope at the time the closure was created.
// Example:
function outer(){
    var a = 10;
    function inner(){
        console.log(a);
    }
    return inner;
}

var funClosure = outer();
funClosure(); // Output: 10

// Another example of closure
function makeCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
var counter = makeCounter();
console.log(counter()); // Output: 1
console.log(counter()); // Output: 2

//closures means a function that has access to its own scope, the outer function's scope, and the global scope.
//the inner function has access to the variables of the outer function even after the outer function has finished executing.
// Example:
function outerFunction() {
    let outerVariable = "I am from the outer function";
    function innerFunction() {
        console.log(outerVariable);
    }
    return innerFunction;
}
var inner = outerFunction();
inner(); // Output: I am from the outer function    

//Lexical Scoping in JavaScript
// Lexical scoping means that the scope of a variable is determined by its location in the source code.
// In JavaScript, functions are lexically scoped, meaning that they have access to variables defined in their outer scope.
// Example:
function outerFunction() {
    let outerVariable = "I am from the outer function";
    function innerFunction() {
        console.log(outerVariable);
    }
    return innerFunction;
}
var inner = outerFunction();
inner(); // Output: I am from the outer function    

//in above example, the innerFunction has access to the outerVariable defined 
// in the outerFunction due to lexical scoping.
//lexical scoping means in above example, the innerFunction has access to the 
// outerVariable defined in the outerFunction due to lexical scoping.

//Lexical Environment in JavaScript
// A lexical environment is a structure that holds identifier-variable mapping. 
// It consists of the local memory and a reference to the outer lexical environment.
// Example:
function milk() {
    var milkPrice = 50;
    return function ghee() {
        return function malai() {
            console.log(milkPrice);
        };
    };
    return ghee;
}
var gheeFunction = milk();
var malaiFunction = gheeFunction();
malaiFunction(); // Output: 50

//in above example, the malai function has access to the milkPrice 
// variable defined in the milk function due to lexical environment.
//,exical environment matlab ki malai function ko milk function ke andar defined 
// milkPrice variable ka access hai due to lexical environment.

//Scope
// Scope in JavaScript refers to the accessibility of variables and functions in different parts of the code.
// simple meaning of scope is ki variable ya function ka access kaha kaha se ho sakta hai.
//simple: Scope is the boundary of a variable or function, which determines where it 
// can be accessed or modified in the code.


//block scope
// Block scope means that a variable is only accessible within the block in which it is defined.
// In JavaScript, variables declared with let and const have block scope, while variables declared with var have function scope.    
//let const are block scoped, var is function scoped.
// example:

var x = 10; // function scope
if (true) {
    let y = 20; // block scope
    const z = 30; // block scope
    console.log(x); // Output: 10
    console.log(y); // Output: 20
    console.log(z); // Output: 30
}
console.log(x); // Output: 10
// console.log(y); // Error: y is not defined
// console.log(z); // Error: z is not defined

//Function Scope
// Function scope means that a variable is only accessible within the function in which it is defined.
// In JavaScript, variables declared with var have function scope, while variables declared with let and const have block scope.
// example:

var a = 10; // function scope
function myFunction() {
    var b = 20; // function scope
    console.log(a); // Output: 10
    console.log(b); // Output: 20
}
myFunction();

//Global Scope
// Global scope means that a variable is accessible from anywhere in the code.
// In JavaScript, variables declared outside of any function or block have global scope.
// example:

var globalVar = "I am a global variable"; // global scope
function myFunction() {
    console.log(globalVar); // Output: I am a global variable
}
myFunction();

//Temporal Dead Zone (TDZ)
// Temporal Dead Zone (TDZ) is a behavior in JavaScript where variables declared with let and const are not accessible before they are initialized.
// This means that if you try to access a variable before its declaration, it will result in a ReferenceError.
// example tdz:
var x=10; // x is in the TDZ from the start of its block until its declaration
console.log(x); 
function a() {
    var x=5; // x is in the TDZ from the start of its block until its declaration
    let y = 20; // y is in the TDZ from the start of its block until its declaration
    const z = 30; // z is in the TDZ from the start of its block until its declaration
    console.log(x);
    console.log(y);
    console.log(z);
}
    console.log(x);  

//In the above example, the variable x is in the TDZ from the start of its block until its declaration.
// The variable y is in the TDZ from the start of its block until its declaration.
output: 10


//
function counter() {
    let count = 0;

    function increment() {
        count++;
        console.log(count);
    }
    function decrement() {
        count--;
        console.log(count);
    }
    return {
        increment,
        decrement
    };
}

const outer = counter();
outer.increment();
outer.decrement();