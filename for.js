let colors = ["green", "red", "orange"];

// for (let key in colors) {
//   console.log(key + " : " + colors[key]);
// }

let person = {
  name: "vicky",
  age: 21,
  gender: "male",
  marks: {
    tam: 50,
    eng: 60,
  },
};

// for (let key in person) {
//   console.log(key);

//   console.log(person[key]);
// }

for (let value of colors) {
  console.log(value);
}

let name = "vicky";

for (let ch of name) {
  console.log(ch);
}

// swapping an array

let arr = [33, 55, 2, 88, 11, 1];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] > arr[j]) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }
}
