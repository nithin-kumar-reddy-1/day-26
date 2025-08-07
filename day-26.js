// Task 1
let numbers = [10, 20, 30, 40, 50];
console.log("Task 1:", numbers);
// Task 2
let colors = ["Red", "Green", "Blue"];
console.log("Task 2:", colors[0], colors[1], colors[2]);

// Task 3
let fruits = [];
fruits[0] = "Apple";
fruits[1] = "Banana";
console.log("Task 3:", fruits);
// Task 4
let mixed = ["Sunny", 25, true, null];
console.log("Task 4 - Length:", mixed.length);
// Task 5
console.log("Task 5 - Last Element:", numbers[numbers.length - 1]);
// Task 6
console.log("Task 6 - Using for loop:");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
// Task 7
let fruitList = ["Mango", "Orange", "Grapes"];
console.log("Task 7 - Using for...of:");
for (let fruit of fruitList) {
    console.log(fruit);
}
// Task 8
console.log("Task 8 - typeof:", typeof fruitList); // object
console.log("Task 8 - isArray:", Array.isArray(fruitList)); // true
// Task 9
let nestedArray = [
    [1, 2],
    [3, 4],
    [5, 6]
];
console.log("Task 9 - Access nested value:", nestedArray[1][0]); // 3
// Task 10
let lang = ["HTML", "CSS", "JavaScript"];
lang[1] = "Python";
console.log("Task 10 - After replacing:", lang);
// Task 11
let tools = ["Hammer", "Wrench"];
tools.push("Screwdriver");
console.log("Task 11:", tools);
// Task 12
let lastTool = tools.pop();
console.log("Task 12 - Removed:", lastTool);
// Task 13
tools.unshift("Drill");
console.log("Task 13 - After unshift:", tools);
// Task 14
let firstTool = tools.shift();
console.log("Task 14 - Removed first:", firstTool);
// Task 15
console.log("Task 15 - Length:", tools.length);
// Task 16
function addUnique(arr, item) {
    if (!arr.includes(item)) {
        arr.push(item);
    }
}
let items = ["pen", "pencil"];
addUnique(items, "pen");
addUnique(items, "eraser");
console.log("Task 16:", items);
// Task 17
let nums = [1, 2, 3, 4, 5];
nums.reverse();
console.log("Task 17 - Reversed:", nums);
// Task 18
let unordered = [32, 12, 5, 89, 3];
unordered.sort((a, b) => a - b);
console.log("Task 18 - Sorted:", unordered);
// Task 19
let letters = ["A", "B", "C", "D", "E"];
letters.splice(1, 2); // Remove B, C
console.log("Task 19 - After splice:", letters);
// Task 20
let animals = ["cat", "dog", "fish", "bird"];
let someAnimals = animals.slice(1, 3);
console.log("Task 20 - Slice copy:", someAnimals);
// Task 21
let nums1 = [1, 2, 3, 4];
let doubled = nums1.map(n => n * 2);
console.log("Task 21 - Doubled:", doubled);
// Task 22
let even = nums1.filter(n => n % 2 === 0);
console.log("Task 22 - Even numbers:", even);
// Task 23
let sum = nums1.reduce((acc, val) => acc + val, 0);
console.log("Task 23 - Sum:", sum);
// Task 24
let found = nums1.find(n => n > 2);
console.log("Task 24 - First > 2:", found);
// Task 25
let fruits2 = ["apple", "banana", "cherry"];
console.log("Task 25 - Includes banana:", fruits2.includes("banana"));
// Task 26
console.log("Task 26 - Index of apple:", fruits2.indexOf("apple"));
// Task 27
let sentence = ["Hello", "World", "From", "Array"].join(" ");
console.log("Task 27 - Joined:", sentence);
// Task 28
let types = [1, 2, 3];
console.log("Task 28 - All numbers:", types.every(item => typeof item === "number"));
// Task 29
let mixNums = [1, -2, 3];
console.log("Task 29 - Contains negative:", mixNums.some(n => n < 0));
// Task 30
let arr1 = [1, 2];
let arr2 = [3, 4];
let combined1 = arr1.concat(arr2);
let combined2 = [...arr1, ...arr2];
console.log("Task 30 - Concat:", combined1);
console.log("Task 30 - Spread:", combined2);