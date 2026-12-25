// Day 4 - Tasks (run with: node day04.js)
// Rule: every answer must be a function that returns a value. Print only when you call it.

// Task 1 - greet
// Write greet(name) that returns "Hello, <name>!". Call it twice with different names.
// Expected output:
// Hello, Aman!
// Hello, Riya!
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Aman"));
console.log(greet("Riya"));






// Task 2 - add and multiply
// Write add(a, b) and multiply(a, b).
// console.log(add(5, 3));       // 8
// console.log(multiply(4, 6));  // 24
function add(a, b) {
  return a + b;
}
function multiply(a, b) {
  return a * b;
}
console.log(add(5, 3));
console.log(multiply(4, 6));







// Task 3 - isEven
// Write isEven(n) that returns true or false. No if needed — return the comparison directly.
// console.log(isEven(10));  // true
// console.log(isEven(7));   // false
function isEven(n) {
  return n % 2 === 0;
}
console.log(isEven(10));
console.log(isEven(7));







// Task 4 - Arrow functions
// Rewrite isEven as a one-line arrow function called isEvenArrow.
// Also write square as an arrow function.
// console.log(isEvenArrow(8));  // true
// console.log(square(9));       // 81
const isEvenArrow = (n) => n % 2 === 0;
const square = (n) => n * n;
console.log(isEvenArrow(8));
console.log(square(9));






// Task 5 - maxOfThree
// Write maxOfThree(a, b, c) that returns the biggest number. (Do not use Math.max.)
// console.log(maxOfThree(10, 45, 23));  // 45
function maxOfThree(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}
console.log(maxOfThree(10, 45, 23));












// Task 6 - Default parameter
// Write area(width, height) that returns width * height.
// If height is not given, it should use width (a square).
// console.log(area(5));     // 25
// console.log(area(5, 3));  // 15
function area(width, height = width) {
  return width * height;
}
console.log(area(5));
console.log(area(5, 3));







// Task 7 - Leap years in a range
// Turn your Day 2 leap-year logic into a function isLeapYear(year).
// Then use a loop to print all leap years from 2000 to 2024.
// Expected output:
// 2000
// 2004
// 2008
// 2012
// 2016
// 2020
// 2024
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
for (let year = 2000; year <= 2024; year++) {
  if (isLeapYear(year)) {
    console.log(year);
  }
}










// Task 8 - Reuse old tasks as functions
// Turn two Day 3 tasks into functions:
//   - factorial(n)
//   - sumOfDigits(number)
// console.log(factorial(5));       // 120
// console.log(factorial(0));       // 1
// console.log(sumOfDigits(4567));  // 22
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
function sumOfDigits(number) {
  let sum = 0;
  let num = Math.abs(number);
  while (num > 0) {
    sum += num % 10;
    num = Math.floor(num / 10);
  }
  return sum;












// Task 9 - Scope puzzle
// Guess first, then run. What is printed?
// let x = 10;
// function showX() {
//   let x = 20;
//   console.log(x);
// }
// showX();
// console.log(x);
// if (true) {
//   let y = 5;
// }
// console.log(typeof y);
// Write one line: why is typeof y equal to "undefined"?
let x = 10;
function showX() {
  let x = 20;
  console.log(x);
}
showX();
console.log(x);
if (true) {
  let y = 5;
}
console.log(typeof y);










