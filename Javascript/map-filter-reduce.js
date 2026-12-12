const employees = [
  { firstName: "Pooja", age: 22, salary: 40000 },
  { firstName: "Rahul", age: 17, salary: 20000 },
  { firstName: "Sneha", age: 25, salary: 60000 },
  { firstName: "Amit", age: 16, salary: 15000 },
  { firstName: "Riya", age: 28, salary: 80000 }
];

// 1. Find employees whose age is greater than 18.
// 2. Extract their salaries.
// 3. Calculate the total salary.

const result = employees
  .filter(employee => employee.age > 18)
  .map(employee => employee.salary)
  .reduce((total, salary) => total + salary, 0);

console.log(result);


const numbers = [1, 2, 3, 4, 5, 6];
// Map:Transform
const doubled = numbers.map(num => num * 2);

// Filter:Select
const evenNumbers = numbers.filter(num => num % 2 === 0);

// Reduce:Accumulate
const sum = numbers.reduce((acc, num) => acc + num, 0);

console.log(doubled);     // [2, 4, 6, 8, 10, 12]
console.log(evenNumbers); // [2, 4, 6]
console.log(sum);         // 21
