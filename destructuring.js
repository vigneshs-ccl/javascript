// array destructuring

const arr = [10, 60, 30];

// const [a,b,c] = arr

// console.log(a);

// ============================

// skip elements

// const [a, ,c] = arr

// console.log(a,c);

// ============================

// can set default values

// const [a=20,b=30,c=40,d=55] = arr
// console.log(a);

// object destructuring

const obj = {
  name: "vicky",
  subject: "chemistry",
  mark: {
    tamil: 50,
    chemistry: 60,
  },
};

// destructuring + default values
// const {name,subject,mark,gender="male"} = obj

// console.log(name);
// console.log(gender);

// ============================

// Nested destructuring
const {
  name,
  subject,
  mark: { tamil, chemistry },
} = obj;

// console.log(name,subject,tamil,chemistry);

// Function Parameters Destructuring

const printUser = ({ userName:name, userStatus }) => {
  return `${name} is logged in ${userStatus}`;
};

const user = {
  userName: "vicky",
  userStatus: "Successfull",
};

console.log(printUser(user));
