// An Object is a variable that can hold many variables.

// Objects are collections of key-value pairs, where each key (known as property names) has a value.

// Objects can describe anything like houses, cars, people, animals, or any other subjects.

const person = {
  name: "vicky",
  age: 22,
};

// person = {name:"vicky1"}

// console.log(person);

// const person1 = person

// person1["age"] = 20
// console.log(person);

// empty obj creation
// const person = {};

// person.name = "vicky";
// person.gender = "male";

// console.log();

// using new keyword

// const person = new Object({
//   name: "vicky",
//   age: 22,
//   eyecolor: "black"
// });

// console.log(person);

// object accessing methods

// console.log(person.name);
// console.log(person["age"]);

// functions in objects

// const car = {
//   name: "Ferrari",
//   color: "red",
//   accelerate: function (speed) {
//     console.log("Speeding up:",speed);
//   },
// };

// car.accelerate(50)

// operations in objects

// modifying

// const student = {
//   name: "vicky",
//   age: 21,
//   subject: "chemistry",
// };

// student.subject = "Physics"; //modified subject

// console.log(student);

// adding object properties

// student.rollno = 129;

// student.study = function () {
//   console.log("studying...");
// };

// student.study();

// console.log(student);
// deleting the object property
// delete student["age"]

// console.log(student);

// nested objects
const student = {
  name: "vicky",
  age: 21,

  marks: {
    tamil: 55,
    eng: 88,
    math: 69,
    chemistry: 66,
    practical: {
      phy: 50,
      che: 50,
    },

    studentMark: () => {
      console.log(`StudentName:${this.name} and his tamil mark: ${this.tamil}`);
    },
  },
};

// student.marks.studentMark()

// let txt = ""
// for(let key in student){
//   console.log(student[key]);
//   txt += student[key]
//   console.log(key.values());

// }

// console.log(txt);
// making object into arrays
// let arrObj = Object.entries(student);
// console.log(arrObj);
// stringfy using in object
// console.log(JSON.stringify(student));
// let txt = ""
// for (let [key, val] of arrObj) {
//   txt += key + " : "+ JSON.stringify(val) +" ";
// }

// console.log(txt);

// function viewNestedObject() {
//   let txt = "";

//   for (key in student) {
//     if (typeof student[key] === "object") {
//       txt += key + " : " + JSON.stringify(student[key]) + " ";
//     } else {
//       txt += key + " : " + student[key] + " ";
//     }
//   }

//   console.log(txt);
// }

// viewNestedObject();


// for(let key in student) {
//   console.log(student[key]);
  
// }

// const obj = {name:"vicky"}

// console.log(obj.toString());


// bind()

// const person1 = {
//   firstName:"John",
//   lastName: "Doe",
//   fullName: function() {
//     return this.firstName + " " + this.lastName;
//   }
// }

// const member = {
//   firstName:"Hege",
//   lastName: "Nilsen",
// }

// let fullName = person1.fullName.bind(member);

// console.log(person1.fullName());


// object destructuring
// const car1 = {
//   CarName:"Ferrari",
//   model:1995,
//   color:"red",
//   seats:4
// }

// const car2 = {
//   color:"blue"
// }


// const car3 = {...car1,...car2}

// console.log(car3);

// let {model,CarName,country="US"} = car1;
// console.log(country);


// const car4 = new Object({
//   name:"vicky",
//   age:20
// })

// console.log(car4);

