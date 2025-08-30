// const arrow = () =>{
//   console.log("this is arrow function");

// }
// arrow()

// with parameters:
// const arrow = (val1,val2) => val1 + val2

// let addedValue = arrow(55,33);

// console.log(addedValue);

// default parameters for function
// function greet(name = "guest", age = 33) {
//   console.log("Welcome " + name + ",age " + age);
// }

// // greet()
// greet("vicky",22);

// Default parameters

// function greet(name = "Guest") {
//   console.log(`Hello, ${name}!`);
// }

// greet(); // Output: Hello, Guest!
// greet("Alice"); // Output: Hello, Alice!

// greet("")

// Example with multiple parameters and undefined:

// function calculateSum(a, b = 10, c = 5) {
//   return a + b + c;
// }

// console.log(calculateSum(1)); // Output: 16 (1 + 10 + 5)
// console.log(calculateSum(1, 20)); // Output: 26 (1 + 20 + 5)
// console.log(calculateSum(1, undefined, 15)); // Output: 26 (1 + 10 + 15)

// function sum(...args){
//   let sum = 0;
//   for(let arg of args){
//     sum += arg
//   }
//   return sum
// }

// let x = sum(2,4,2,1,56,7,78,75,77);

// console.log(x);

// this keyword

// function declaration
function functionDeclaration() {
  return "Function Declaration";
}

// console.log(sample());

// function expression

const functionExpression = function () {
  console.log("Function Expression");
};

// functionExpression()

// arrow function

const arrowFunctions = () => {
  console.log("Arrow Function");
};

// arrowFunctions()

// IIFE - Imediately Invoked Function Expression

// (function () {
//   console.log("IIFE function");
// })();

// parameters and arguments for functions
// function declaration
// function add(a,b){
//   return a + b;
// }

// function expression
// const add = function (a, b) {
//   return a + b;
// };

// function arrow
// const add = (a,b) => a+b

//
// console.log(add(66, 44));

// calculating area of rectangle using IIFE

const areaOfRectangle = (function (length, width) {
  return length * width;
})(10, 5);

// console.log(areaOfRectangle);

// calculating sum of the numbers
const numbers = [2, 5, 8, 10];

const sumOfNumbers = (function (numbers) {
  let sum = 0;
  for (number of numbers) {
    sum += number;
  }
  return sum;
})(numbers);

// console.log(sumOfNumbers);



