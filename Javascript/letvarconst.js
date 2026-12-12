//var,let,const
// In JavaScript, var, let, and const are used to declare variables, but they have different scoping rules and behaviors.
// var: Variables declared with var are function-scoped or globally-scoped if declared outside a function. They can be re-declared and updated within their scope. However, they are hoisted to the top of their scope, which means they can be accessed before their declaration, but their value will be undefined until the line of code where they are assigned a value is executed.
// var can be initialized without a value, and its value will be undefined until it is assigned a value.
var x ;
console.log(x); // Output: undefined
x=10;
console.log(x); // Output: 10

console.log(y); // Output: undefined
var y = 20;
console.log(y); // Output: 20

console.log(z); // Output: ReferenceError: z is not defined
// let: Variables declared with let are block-scoped, which means they are only accessible within the block in which they are defined. They can be updated but not re-declared within their scope. Like var, they are also hoisted to the top of their scope, but they are not initialized until the line of code where they are assigned a value is executed. This means that if you try to access a let variable before its declaration, it will result in a ReferenceError.
// let can be initialized without a value, and its value will be undefined until it is assigned a value.
let a;
console.log(a); // Output: undefined
a=30;
console.log(a); // Output: 30

// const: Variables declared with const are block-scoped, which means they are only accessible within the block in which they are defined. They cannot be updated or re-declared within their scope. Like var and let, they are also hoisted to the top of their scope, but they are not initialized until the line of code where they are assigned a value is executed. This means that if you try to access a const variable before its declaration, it will result in a ReferenceError.
// const can be initialized with a value, and its value cannot be changed once it is assigned.
const b = 40;
console.log(b); // Output: 40
// b=50; // Error: Assignment to constant variable. 
const c = 60; // This is valid
// const b = 50; // Error: Identifier 'b' has already been declared

//var can be redeclared and reinitialized, 
// let can be reinitialized but not redeclared, 
// const cannot be redeclared or reinitialized.

var d= 70; // This is valid
function test() {
    var d = 80; // This is valid
    console.log(d); // Output: 80
    let e = 90; // This is valid
    console.log(e);
}
console.log(d); // Output: 70
// console.log(e); // Error: e is not defined

//Window object
// In JavaScript, the window object is a global object that represents the browser window or tab in which the script is running. It provides access to various properties and methods that allow you to interact with the browser and manipulate the content of the web page.
// The window object is automatically created by the browser when a web page is loaded, and it serves as the top-level object in the JavaScript hierarchy. All global variables and functions are properties of the window object, which means that they can be accessed using the window keyword or simply by their name.
//example:
// console.log(window); // Output: Window object
console.log(window.innerWidth); // Output: Width of the browser window
console.log(window.innerHeight); // Output: Height of the browser window    
console.log(window);
var g = 110; // This is valid
console.log(window.g); // Output: 110
const h = 120; // This is valid
console.log(window.h); // Output: undefined

let f = 130; // This is valid
console.log(window.f); // Output: undefined

//This
// In JavaScript, the this keyword refers to the object that is currently executing the code. It is a special keyword that can be used to access properties and methods of the current object.
// The value of this is determined by how a function is called, and it can refer to different objects depending on the context in which it is used.
// In the global context, this refers to the window object in a browser or the global object in Node.js. In a function, this refers to the object that called the function. In an object method, this refers to the object itself. In a constructor function, this refers to the newly created object.  



//demons