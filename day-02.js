// Task 1 (4 min) - Voting eligibility
// age = 17. If age is 18 or more print "Eligible to vote",
// otherwise print "Not eligible to vote".
// Test with 17, 18 and 25.
let age2 = 17;
if(age2>=18){
   console.log("Eligible  to vote");
}
else{
    console.log("Not Eligible  to vote");
}





// Task 2 (4 min) - Positive, negative or zero
// Take a number. Print "Positive", "Negative" or "Zero".
// Test with -5, 0, 8.
let num = -5;
if(num > 0){
    console.log("Positive ");
}
else if(num < 0){
    console.log("Negative");
}
else{
    console.log("Zero");
}





// Task 3 (6 min) - Grade calculator
// Print the grade for marks:
// 90 or more: A
// 75 to 89: B
// 50 to 74: C
// Below 50: Fail
// Test with 92, 82, 55, 30.
let x = 82;
if(x >= 90){
    console.log("Grade : A");
}
else if(x >=75){
    console.log("Grade : B");
}
else if(x >= 50){
    console.log("Grade : C");
}
else{
    console.log("Fail");
}





// Task 4 (6 min) - Leap year
// A year is a leap year if it is divisible by 4 and not by 100,
// OR it is divisible by 400.
// Test with 2024, 1900, 2000.
let y = 2000;
if(y % 4===0 && y % 100 !==0 || y % 400 === 0){
    console.log(y + " is a leap year");
}
else{
    console.log(y + " is not a leap year");
}







// Task 5 (5 min) - Largest of three
// a = 15, b = 42, c = 27.
// Print the largest using if / else if and &&.
// Do not use Math.max.
let a = 15;
let b = 42;
let c = 27;
if(a >= b && a >= c){
    console.log("Largest:" + a);
}
else if(c >= b && c >= a){
    console.log("Largest:" + c);
}
else{
    console.log("Largest:" + b);
}








// Task 6 (5 min) - Day name with switch
// day = 3 should print Wednesday.
// (1 = Monday ... 7 = Sunday).
// Anything else prints "Invalid day".
// Test with 1, 7, 9.
let day = 3
if(day ===1){
    console.log("Monday");
}
else if(day === 2){
    console.log("Tuesday");
}
else if(day === 3){
    console.log("Wednesday");
}
else if(day === 4){
    console.log("Thursday");
}
else if(day === 5){
    console.log("Friday");
}
else if(day === 6){
    console.log("Saturday");
}
else if(day === 7){
    console.log("Sunday");
}
else{
    console.log("Invalid day");
}









// Task 7 (3 min) - Ternary
// Using the ternary operator, print "7 is Odd" / "10 is Even"
// for a number n.
const p = 7;
const status = p % 2===0 ? "Even" : "Odd";
console.log(p + " is " + status); 

