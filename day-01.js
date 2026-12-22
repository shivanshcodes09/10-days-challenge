// DAY 01 - Variables, Data Types and Operators

// Task 1 - Hello
// Create variables for your name, city and age.
// Use const for name and city, let for age.
// Print each value on a separate line.
const myName = "Shivansh";
const city = "Gurgaon";
let age = 18;
console.log(myName);
console.log(city);
console.log(age);


// Task 2 - Introduction
// Using the same variables, print an introduction
// using a template literal.
console.log(`Hi, I am ${myName}. I am ${age} year old and I live in ${city}.`);


// Task 3 - Rectangle
// Given width = 8 and height = 5,
// calculate and print the area and perimeter.
let width = 8;
let height = 5;
let ans1 = width * height
let ans2 = 2 *(width + height)
console.log("Area :"+ ans1);
console.log("Perimeter :"+ ans2);


// Task 4 - Celsius to Fahrenheit
// Convert 37 degrees Celsius to Fahrenheit.
// Formula: F = C * 9 / 5 + 32
let x = 37
let y = x * 9 / 5 + 32
console.log(x + "°C = " + y + "°F");



// Task 5 - typeof
// Create five variables of types:
// string, number, boolean, undefined and null.
// Print the typeof each variable.
// Explain why typeof null returns "object".
console.log(typeof "Qwinky");
console.log(typeof 13);
console.log(typeof false);
console.log(typeof undefined);
console.log(typeof null);



// Task 6 - Predict, then run
// Predict the output before executing:

// 1 console.log("5" + 2);
// 2 console.log("5" - 2);
// 3 console.log("5" * "2");
// 4 console.log(Number("abc"));
// 5 console.log(true + 1);

// Explain why "5" + 2 and "5" - 2 behave differently.
// ans1 - 52
// ans2 - 3
// ans3 - 10
// ans4 - nan
// ans5 - 2






// Task 7 - Swap
// Given a = 10 and b = 20,
// swap their values using a third variable.
// Print the updated values.
let a = 10;
let b = 20;
let temp = a;
a = b;
b = temp;
console.log("a = " + a , ", b = " + b);



// Task 8 - Remainder and digits
// Given num = 4567:
// a) Print the last digit.
// b) Print the number without its last digit.
// c) Print the remainder of 7 divided by 2.
// d) Print the remainder of 10 divided by 2.
let num = 4567;
console.log(num % 10);
console.log((num - num%10) / 10);
console.log((num % 10)%2 );
console.log(10 % 2);


// Bonus - Split the bill
// A total bill of 1250 is shared by 4 friends.
// Print how much each person pays,
// rounded to exactly two decimal places.
let price = 1250;
let split = price/4;
console.log(split.toFixed(2));








