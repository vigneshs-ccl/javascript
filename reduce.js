const numbers = [90, 20, 30, 40];
// sum of all numbers

const sumOfAllNumbers = numbers.reduce((acc, curr) => {
  console.log(curr);
  
  return curr;
}, 0);

console.log(sumOfAllNumbers);

// max of the array

const maxFinder = numbers.reduce((acc, curr) => {
  if (curr > acc) {
    acc = curr;
  }
  return acc;
}, 0);

// console.log(maxFinder);

// student object
const students = [
  { name: "Alice", marks: 85 },
  { name: "Bob", marks: 72 },
  { name: "Charlie", marks: 90 },
  { name: "David", marks: 60 },
];

const totalMarks = students.reduce((acc, curr) => {
  return (acc += curr.marks);
}, 0);

// console.log(totalMarks);

function hello() {
  console.log("dfsdf");
}
// console.log(typeof hello);
