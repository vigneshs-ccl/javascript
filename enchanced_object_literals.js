const name1 = "vicky";

const age1 = 22;

// const person = { name1, age1 };

// console.log(person);

const person2 = {
  name1,
  greet() {
    console.log("welcome");
  },
};

// In Es5 you need to enter both object key and variable key which hold value
// easier to read and more concise
let name = "one";
let age = 25;
let salary = 3500;
let emp = {
  name: name,
  age: age,
  salary: salary,
};
// console.log(emp)
// using Enhanced Object Literals
// shorthand syntax
let emp1 = {
  name,
  age,
  salary,
  // function shorthand
  showSalary() {
    console.log(`employee salary is:${salary}`);
  },
};

// emp1.showSalary();

// Computed Property Names

const dynamicKeyName = "name";
const dynamicKeyAge = "age";
const person = {};

person[dynamicKeyName] = "vicky";
person[dynamicKeyAge] = 21;

// console.log(person);


