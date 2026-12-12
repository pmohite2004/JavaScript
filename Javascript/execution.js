//Execution context
//Everything in js happens inside an execution context.
//Execution context has two types: Global Execution Context and Function Execution Context.
//Execution context is prepared in two phases: Memory Creation Phase and Code Execution Phase.
//In memory creation phase, the js engine scans the code and allocates memory for variables and functions.
// In code execution phase, the js engine executes the code line by line.
//it executes statements sequentially and assigns a value to the variable in memory. 
// If a variable is not assigned a value, it is assigned undefined by default.

//whenever a funnction is invoked, a new execution context is created for that function.
//This new execution context has its own memory space and can access variables and functions defined in its own scope as well as in the outer scopes.
//The function executes its code & when it returns its execution context is popped from the call stack
//Control returns the calling function's execution context, which resumes execution from where it left off.
//the call stack follows the Last In First Out (LIFO) principle, meaning that the last function to be called is the first one to finish executing and be removed from the stack.
//this process continues until all functions have finished executing and the call stack is empty, at which point the program has completed its execution.

var n=2;
function square(num){
    var ans = num*num;
    return ans;
}
var square2 = square(n);// function invocation
console.log(square2); // Output: 4
var square4 = square(4);
console.log(square4); // Output: 16

//function invocation
//on line 22 the function square is invoked with the argument n, which has a value of 2. 
// This creates a new execution context for the square function,
//  which has its own memory space and can access the variable
//  num defined in its own scope as well as the variable n defined in the outer scope. 
// The function executes its code and returns the value of ans, which is 4. 
// The execution context for the square function is then popped from the call stack, 
// and control returns to the global execution context, which resumes execution from where it left off.
//  The returned value of 4 is assigned to the variable square2, which is then logged to the console.

//Return states that the function has completed its execution and is returning a value to the calling function.
//return states that now return the control of program to the place where the function was invoked and also return the value to the calling function.

//JSEngine-> Global Execution Context -> Memory Creation Phase -> 
// Code Execution Phase -> function invocation -> Call Stack -> Return -> Execution complete

// function Numbers(){
//     for(var i=1;i<=5;i++){
//         setTimeout(function(){
//             console.log(i);
//         },3000);
//     };
// }
// const serial=Numbers();


// function Numbers(){
//     for(let i=1;i<=5;i++){
//         setTimeout(function(){
//             console.log(i);
//         },3000);
//     };
// }
// const serial1=Numbers();

// var solution:IIFE Immediately Invoked function execution expression invocation
function Numbers(){
    for(var i=1;i<=5;i++){
        (function(currentValue){
            setTimeout(function(){
                console.log(currentValue);
            },3000);
        })(i);
    }
}
Numbers();