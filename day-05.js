// Task 1 (6 min) - Fruits basket
// Start with ["Apple", "Banana", "Mango"].
// 1. Add "Orange" at the end
// 2. Add "Grapes" at the start
// 3. Remove the last item
// 4. Print the array, its length, the first item and the last item
// 5. Using a for loop, print every fruit with a number
// Expected: ['Grapes', 'Apple', 'Banana', 'Mango'], Length: 4, First: Grapes, Last: Mango, 1..4 list
const fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");
fruits.unshift("Grapes");
fruits.pop();
console.log(fruits);
console.log(fruits.length);
console.log(fruits[0]);
console.log(fruits[fruits.length -1]);
console.log(fruits);
for(let i =0;i<fruits.length ;i++){
    console.log(i + 1 + " " +  fruits[i]);
}










// Task 2 (4 min) - Sum and average
// marks = [45, 78, 90, 62, 85]. Print the sum and the average.
// Expected: Sum: 360, Average: 72
const marks = [45, 78, 90, 62, 85];
let sum = 0;
for(let i=0;i<marks.length;i++){
    sum = sum + marks[i];
}
console.log(sum);
let avg = sum / marks.length;
console.log(avg);









// Task 3 (5 min) - Max and min (no Math.max)
// numbers = [12, 5, 89, 34, 7]. Find the biggest and smallest number using a loop.
// Expected: Max: 89, Min: 5
const numbers = [12, 5, 89, 34, 7];
let max = numbers[0];
let min = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
  if (numbers[i] < min) {
    min = numbers[i];
  }
}

console.log("Max:", max);
console.log("Min:", min);







// Task 4 (4 min) - map
// 1. Double every number in [1, 2, 3, 4, 5] -> [2, 4, 6, 8, 10]
// 2. Make every name uppercase in ["aman", "riya", "kabir"] -> ['AMAN', 'RIYA', 'KABIR']
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map((n) => n * 2);
console.log(doubled);


const names = ["aman", "riya", "kabir"];
const upperNames = names.map(name => name.toUpperCase());
console.log(upperNames)








// Task 5 (4 min) - filter
// 1. From [10, 55, 80, 20, 65] keep numbers greater than 50 -> [55, 80, 65]
// 2. From marks = [35, 78, 40, 22, 91] keep the marks of students who passed (40 or more) -> [78, 40, 91]
const numbs = [10, 55, 80, 20, 65];
const greaterThan50 = numbs.filter(num => num > 50);
console.log(greaterThan50);

const markss = [35, 78, 40, 22, 91];
const passedMarks = markss.filter(mark => mark >= 40);
console.log(passedMarks);








// Task 6 (3 min) - reduce
// cart = [199, 499, 299] are item prices. Find the total using reduce.
// Expected: Cart total: 997
const cart = [199, 499, 299];
const total = cart.reduce((acc, price) => acc + price, 0);
console.log("Cart total:", total);













// Task 7 (4 min) - find, includes, indexOf
// 1. Find the first even number in [7, 9, 12, 15, 18] -> First even: 12
// 2. With fruits = ["Apple", "Banana", "Mango"]
//    print: is "Mango" in it? (true), is "Kiwi" in it? (false),
//    what is the index of "Banana"? (1), what is the index of "Kiwi"? (-1)
const nums4 = [7, 9, 12, 15, 18];
const firstEven = nums4.find(num => num % 2 === 0);
console.log("First even:", firstEven);

const fruitss = ["Apple", "Banana", "Mango"];
console.log(fruits.includes("Mango"));
console.log(fruits.includes("Kiwi"));
console.log(fruits.indexOf("Banana"));
console.log(fruits.indexOf("Kiwi"));














// Task 8 (5 min) - sort
// numbers = [40, 100, 1, 5, 25, 10]
// 1. Sort with plain sort() and look at the wrong result -> [1, 10, 100, 25, 40, 5]
// 2. Sort small to big the right way -> [1, 5, 10, 25, 40, 100]
// 3. Sort big to small -> [100, 40, 25, 10, 5, 1]
//    Sort a copy ([...numbers].sort(...)) so the original stays the same.
// Write one line: why did plain sort() put 100 before 25?
const numbers1 = [40, 100, 1, 5, 25, 10];
console.log([...numbers1].sort());
console.log([...numbers1].sort((a, b) => a - b));
console.log([...numbers1].sort((a, b) => b - a));

