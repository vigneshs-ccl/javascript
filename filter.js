const numbers = [12, 5, 8, 130, 44];
// greater than 10 values filter
const greaterThanTen = numbers.map((number) => number > 2);

console.log(greaterThanTen);

// student object filter

const students = [
  { name: "Alice", avg_mark: 85 },
  { name: "Bob", avg_mark: 72 },
  { name: "Charlie", avg_mark: 90 },
  { name: "David", avg_mark: 60 },
];

const topScoredStudents = students.filter((student) => student.avg_mark > 80);

// console.log(topScoredStudents);

// array of products

const products = [
  { name: "Laptop", price: 1500 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 75 },
  { name: "Monitor", price: 300 },
];

// const greaterThan100 = products.filter((product) => product.price >= 100);

// const arrToString = greaterThan100.map(
//   (filteredProduct) => `${filteredProduct.name} costs ${filteredProduct.price}`
// );

// console.log(arrToString);

const greater = products
  .filter((product) => product.price >= 100)
  .map((product) => `${product.name} costs $${product.price}`);

// console.log(greaterThan100);
