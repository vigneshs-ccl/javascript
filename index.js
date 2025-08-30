// var,let,const 

var name1 = "vicky"//older way
let name2 = "abi"
const name3 = "sudhan"//cannot be reassigned


// variable declaration :
  // - Meaningfull
  // - dont start with number
  // - $ and 

// conditional arguments 
// let myAge = 15;

// let calculateAge = myAge > 18;

// calculateAge
//   ? console.log("eligible to vote:", calculateAge)
//   : console.log(`You are ${calculateAge} to vote`);

// array
// let age = [20,15,10]
// let familyAges = age;
// age[0] = 5
// console.log(familyAges)
// console.log(age);

// let salary;

// console.log(salary);

// console.log(Number(undefined));

// switch

// switch (salary) {
//   case  15000:
//     console.log("fully applicable");
//     break;

//   case 10000:
//     console.log("applicable");
//     break;

// }

// loops
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// let isEligible = false;
// let age = 15;
// while (isEligible === false) {
//   if (age >= 18) {
//     isEligible = true;
//   }
//   console.log(age);
//   age++;
// }

// console.log("eligible: "+isEligible);

// for in

// let person = {Name:"vignesh",age:22};

// for(let key in person){
//   console.log(key,": ",person[key]);
// }

// for of

// let arr = [10, 20, 30];

// for(let val of arr){
//   console.log(val);

// }

// let name1 = "vicky"
// for(let val in name1){
//   console.log(name1[val]);

// }

// let name1 = "vicky"
// for(let val in name1){

//   if(name1[val]==="c"){
//     continue;
//   }
//   console.log(name1[val]);

// }

// functions

// myCars();//hoisted so i will work
// function myCars() {
//   let cars = ["ferrari", "BMW", "Toyota"];

//   // for in
//   // for (let car in cars) {
//   //   console.log(cars[car]);
//   // }

//   // for of
//   for (let car of cars) {
//     console.log(car);
//   }
// }

// function Expression

// let myCars = function(){
//   let cars = ["ferrari", "BMW", "Toyota"];

//   // for of
//   for (let car of cars) {
//     console.log(car);
//   }
// }

// myCars()


// arrow funcitions
// let myCars = () => {
//   let cars = ["ferrari", "BMW", "Toyota"];
//   let i = 0;
//   while (i < cars.length) {
//     console.log(cars[i]);
//     i++;
//   }
// };

// myCars();

// hoisting 
// console.log(myLetVar);//referenceError

// const myLetVar = 20;


// console.log(age);//reference error

// let age = 10;


// function outer() {
//     console.log(a); // undefined
//     var a = 5;
//     function inner() {
//         console.log(b); // undefined
//         var b = 10;
//     }
//     inner();
// }
// outer();

// primitive
// number
// let number = "2.02" - "2"

// // string

// let string = "vicky"

// // boolean

// let bool = !!"vicky"



// // bigint

// let largeInt = 1234567890123456789012345678901234567890n;

// // undefined

// let name5;



// null


// let num = 2.02444434343 - 2
// // numbers 64 bits
// console.log(num);

















