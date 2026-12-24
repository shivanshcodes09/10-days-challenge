/*
==================================================
Day 3 - Tasks
60-minute plan: 10 min read Concepts, 40 min tasks, 5 min check Solutions, 5 min recap (3 lines: what did I learn?)
Setup: create day03.js, run with `node day03.js`
Tip: put each task inside its own { } block so variable names do not clash.
Stuck in an infinite loop? Press Ctrl + C.
==================================================
*/

// Task 1 (4 min) - Count up and count down
// Print 1 to 10 using a for loop. Then print 10 down to 1 using a while loop.
// Expected output:
// 1
// 2
// ...
// 10
// 10
// 9
// ...
// 1
{
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }

  let i = 10;
  while (i >= 1) {
    console.log(i);
    i--;
  }
}

// Task 2 (4 min) - Even numbers
// Print the even numbers from 2 to 20 in two ways:
// 1. A loop that jumps by 2
// 2. A loop over 1 to 20 that checks i % 2 === 0
// Expected output:
// 2
// 4
// 6
// ...
// 20
{
  for (let i = 2; i <= 20; i += 2) {
    console.log(i);
  }

  for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
}

// Task 3 (4 min) - Sum
// Find the sum of numbers from 1 to 100.
// Expected output:
// Sum: 5050
{
  let sum = 0;

  for (let i = 1; i <= 100; i++) {
    sum = sum + i;
  }

  console.log("Sum:", sum);
}

// Task 4 (4 min) - Multiplication table
// Print the table of 7 up to 10.
// Expected output:
// 7 x 1 = 7
// 7 x 2 = 14
// ...
// 7 x 10 = 70
{
  for (let i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
  }
}

// Task 5 (4 min) - Factorial
// Find the factorial of 5 (1 x 2 x 3 x 4 x 5).
// Expected output:
// 5! = 120
{
  let fact = 1;

  for (let i = 1; i <= 5; i++) {
    fact = fact * i;
  }

  console.log("5! =", fact);
}

// Task 6 (6 min) - Sum of digits
// Use a while loop to find the sum of digits of 4567.
// Hint: Day 1 trick - % 10 for the last digit, / 10 with Math.floor to remove it.
// Expected output:
// Sum of digits: 22
{
  let n = 4567;
  let sum = 0;

  while (n > 0) {
    let digit = n % 10;
    sum = sum + digit;
    n = Math.floor(n / 10);
  }

  console.log("Sum of digits:", sum);
}

// Task 7 (6 min) - FizzBuzz (famous interview question)
// Loop from 1 to 15.
// - Multiple of 3 -> print Fizz
// - Multiple of 5 -> print Buzz
// - Multiple of both -> print FizzBuzz
// - Otherwise print the number
// Hint: which case must you check first, and why?
// Expected output:
// 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz (one per line)
{
  for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
      console.log("Fizz");
    }
    else if (i % 5 === 0) {
      console.log("Buzz");
    }
    else {
      console.log(i);
    }
  }
}

// Task 8 (8 min) - Star triangle
// Print the star triangle pattern from the PDF using a loop inside a loop.
// Build each line as a string, then console.log it once per row.
// (Check the PDF for the exact number of rows)
{
  for (let i = 1; i <= 5; i++) {
    let line = "";

    for (let j = 1; j <= i; j++) {
      line = line + "* ";
    }

    console.log(line);
  }
}

