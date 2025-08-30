// array creation
const colors = ["blue", "black", "red"];

// using new Array

const car = new Array("Toyota", "BMW");

// accessing array elements

let colorBlue = colors[0];

// modifying

colorBlue[1] = "orange";

// converting array to string

let carString = car.toString();

// console.log(typeof colors);

// functions in the array

let func = [
  function index1() {
    console.log("index1");
  },
  function index2() {
    console.log("index2");
  },
  () => {
    console.log("arrow anonymous array");
  },
];

// length of the array
let arrLength = func.length;

// sorting array
let sorted = car.sort();

// Accessing last element
let lastColor = colors[colors.length - 1];

// looping array elements
let store = "";
for (let i = 0; i < colors.length; i++) {
  store += colors[i] + " ";
}

// using push() to add new element in array

colors.push("green", "brown");

// using length to add new values

colors[colors.length] = "yellow";

// array methods

// 1.length

let len = colors.length;

// toString

let arrayToString = colors.toString();

// at()

let color = colors.at(0); //get the value at the specified index

// join()

let starSeparater = colors.join(" * "); //separater for array values

// pop()

let removeElement = colors.pop(); //removes last index

// push()

let addElement = colors.push("white");

// shift()

let shiftElement = colors.shift(); //removes first element and shifts the elements to lower index

// unshift()

let unShiftElement = colors.unshift("gray"); //returns new array length

// Merging Arrays (Concatenating)

let lang = ["tamil", "english", "malayalam"];

let lang2 = ["Hindi", "Marathi"];

let languages = lang.concat(lang2, "Kannadam");

// slice()
const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];

const citrus = fruits.slice(2); //creates new array

// toSorted() - it did not modify the actual array

let sortedColor = colors.toSorted();

// toReversed()
let revSortColor = colors.toReversed();

// map

const prices = [1, 2, 3, 4, 5];

const evens = prices.map((price) => {
  if (price % 2 === 0) {
    return true;
  } else {
    return false;
  }
});

const doubleNumbers = prices.map((val) => {
  return val * 2;
});

// filter

let gender = ["male", "female", "other", "male", "female"];

const isMale = gender.filter((f) => f === "female");

const noOfMale = isMale.length;

// extracting names from objects

const students = [
  { name: "Vicky", age: 11 },
  { name: "Arun", age: 22 },
  { name: "Kani", age: 13 },
];
// map function
let studentNames = students.map(function (student, index) {
  return student.name;
});

// filter function
let isEligible = students.filter((student) => {
  return student.age > 18;
});

// console.log(isEligible);





