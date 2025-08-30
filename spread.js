let arr1 = [2,4,5]

let arr2 = [5,6,7]
// array spread operator combaining
let arr3 = [...arr1,...arr2]

// console.log(arr3);

// copy the array

let copy = [...arr3]

// console.log(copy);

// object - spread
// replace the values
const obj1 = {
  userName:"vicky",
  userStatus:"logged-in"
}

const obj2 = {
  userStatus:"logged-out",
  isEligible:true,
}

const obj3 = {...obj1,...obj2}


// console.log(obj3);

// ...rest operator
const [...all] = [1,2,3,5]

// console.log(all);

function objCall([a,...rest]){
  console.log("user is here",rest);
}

// const sampleObject = {
//   name:"vicky",
//   age:33,
//   isEligible:true
// }

const sampleArray = ["vicky",44,true]

objCall(sampleArray)








