let numbers = [2, 5, 10, 20];
// double values

let doubleValues = numbers.map((number) => number + 1);

console.log(doubleValues);

// console.log(typeof doubleValues);

// double number plus string
let doubleString = numbers.map((number) => number * 2 + " " + "points");

// console.log(doubleString);

// student object

const students = [
  { name: "Alice", mark: 85 },
  { name: "Bob", mark: 72 },
  { name: "Charlie", marks: 90 },
  { name: "David", marks: 60 },
];

const studentsDetails = students.map(
  (student) => `${student.name} scored ${student.marks} marks`
);

// console.log(studentsDetails);

// product prices

const prices = [150, 80, 200, 50, 300];

const discount = prices.map((price) => {
  let final_price =
    price >= 100
      ? price * 0.9 // 10% discount
      : price * 0.95; // 5% discount
  return `Original: ${price} Discounted: ${final_price}`;
});

// console.log(discount);
