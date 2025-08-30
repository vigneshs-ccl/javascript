// const cars = [
//   {
//     name: "vicky",
//     age: 21,
//     gender: "male",
//   },
//   "BMW",
//   "Toyota",
// ];

// const persons = {
//   name: "vicky",
//   age: 21,
//   gender: "male",
// };

// for (let car in cars) {
//   console.log(car.age);
// }

// let name1 = null

// // for(let name of name1){
// //   console.log(name);
// // }
// // for (let person of persons) {
// //   console.log(person);
// // }

// // let i = 0

// // do{
// // console.log("120",i);
// // i++;
// // }while(i<2);

// // while(i<2){
// // console.log("166",i);
// // i++;
// // }

// let name2 = "vicky"
// for(let name in name2){
//   console.log(name2[name]);
  
// }

let original_price = 150

let discound_price = original_price

if(original_price > 100){
  const discountAmount = original_price * 0.10;

  discound_price = original_price - discountAmount
}

console.log(discound_price);




