console.log("Hello, JavaScript");

const myName = "Aloysius Emmanuel"; //variable about myself
let myAge = 30; //variable about my age

console.log('My name is ', myName, 'and I am ', myAge, 'years old');

const myString = "Dog"; // variable of type string
const myNumber = 10; // variable of type number 
const isSevenOdd = true; // variable of type true

console.log(typeof myString)    //string
console.log(typeof myNumber)    //Number
console.log(typeof isSevenOdd)  //Boolen

//Joining of text to form a sentence using backticks
const joinText = `My name is ${myName}, I do not like ${myString}s, and I love number ${myNumber}. I am also a ${isSevenOdd} lover of software development`;
console.log(joinText)

//Doing some maths with + - * / and %

console.log('Addition:', '5 + 6 = ', 5 + 6);    // 11
console.log('Subtraction:', '10 - 3 =', 10 - 3);    // 7
console.log('Multiplication', '20 * 3 = ', 20*3);   // 60
console.log('Division:', '30/3 = ', 30/3);      // 10
console.log('Remaider:', '24 % 7 = ', 24 % 7)   // 3

//working out my age from when i was born
const dob = 1985;
const presentYear = 2026;
myAge = presentYear - dob;
console.log(myAge)