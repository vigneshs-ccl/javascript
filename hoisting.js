hello(); //it used the hello() function before even initialized
function hello() {
  console.log("function hello is called");
}

// this is called hoisting...

arrow(); //it takes the arrow function as a variable
// memory creation phase,it is considered as a variable.
let arrow = () => {
  //arrow:undefined
  console.log("this is a arrow function");
};



