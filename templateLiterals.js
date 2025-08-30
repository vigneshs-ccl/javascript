const name = "Alice";
const age = 25;

// Traditional way
const greeting1 = "Hello, " + name + ". You are " + age + " years old.";

// Template literal
const greeting2 = `Hello, ${name}. You are ${age} years old.`;

console.log(greeting2); // Hello, Alice. You are 25 years old.


// Multi-line
const message = `This is line 1
This is line 2
This is line 3`;

console.log(message);
