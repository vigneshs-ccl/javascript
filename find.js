const arr = [11, 55, 10, 99, 22];

const findElement = arr.find((element) => element);

console.log(findElement);

const checkConditionSome = arr.some((element) => element > 99);

// console.log(checkConditionSome);

const checkConditionEvery = arr.every(function (num) {
  // console.log(num);
  
  return num < 5;
});

// console.log(checkConditionEvery);

const students = [
  { name: "vicky", age: 33, mark: 88 },
  { name: "abi", age: 23, mark: 58 },
  { name: "sudhan", age: 13, mark: 38 },
];

// const firstGrade = [];
// const isAllPass = students.some((student) => {
//   if (student.mark < 30) {
//     firstGrade.push(student);
//     return true;
//   }
// });

// console.log(isAllPass);
// console.log(firstGrade);
