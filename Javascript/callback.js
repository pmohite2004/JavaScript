//Callback Function in JS
// A callback function is a function that is passed as an argument to another function and is executed after the completion of that function.
// Callback functions are commonly used in asynchronous programming, where a function may take some time to complete its execution, and the callback function is called once the operation is finished.
// Example:

setTimeout(function() {
    console.log("setTimeout function executed after 4 seconds");
}, 4000);
function x(y) {
    console.log("This is a function x");
    y();
}
x(function y(){
    console.log("This is a y function");
});

//JS is a synchronous and single-threaded language, which means that it can only execute one task at a time. However, it can handle asynchronous operations using callbacks, promises, and async/await.
//means that JS can execute one task at a time, but it can also handle multiple tasks concurrently using asynchronous programming techniques. This allows JS to perform non-blocking operations, such as making API calls or reading files, without freezing the main thread of execution.
//exmaple
var a = 10;
function b() {
    console.log("This is function b");

setTimeout(function() {
    console.log("This is a setTimeout function");
}, 2000);
}
b();
console.log(a); 


//Event Listeners
// In JavaScript, event listeners are functions that are used to handle events that occur on HTML elements. 
// An event listener is attached to an element and listens for a specific event, such as a click or a keypress.
// When the event occurs, the event listener function is executed, allowing you to perform actions in response to the event.
// Example:
function attachEventListener() {
let count=0;
var button = document.getElementById("myButton");
button.addEventListener("click", function() {
    count++;
    console.log("Button clicked!", count);
});
}
attachEventListener();

