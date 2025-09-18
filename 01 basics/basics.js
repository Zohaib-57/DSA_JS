// # JavaScript Basics for DSA

// 1. Variables & Scope (`let`, `const`, `var`)

// `var`: function-scoped, *hoisted*, can be re-declared.
// `let`: block-scoped, can be reassigned but not re-declared in the same scope.
// `const`: block-scoped, cannot be reassigned (but objects/arrays inside can still be modified).

if (true) {
	var x = 10; // function-scoped
	let y = 20; // block-scoped
	const z = 30; // block-scoped
}
console.log(x); // 10 (accessible)
// console.log(y); // Error
// console.log(z); // Error

// 2. Loops & Conditions

// Conditions: `if`, `else if`, `else`, `switch`.
// Loops: `for`, `while`, `do-while`, `for...of`, `for...in`.

// Example
let n = 3;

if (n > 5) {
	console.log("Greater than 5");
} else {
	console.log("5 or less"); // runs
}

for (let i = 0; i < 3; i++) {
	console.log("i =", i);
}
// i=0, i=1, i=2

// 3. Functions

// Declaration: traditional function, hoisted.
// Expression: assigned to a variable, not hoisted.
// Arrow: concise, no `this` binding.
// Recursion: function calls itself.

// Example

// Declaration
function add(a, b) {
	return a + b;
}

// Expression
const multiply = function (a, b) {
	return a * b;
};

// Arrow
const square = (x) => x * x;

// Recursion
function factorial(n) {
	if (n === 0) return 1;
	return n * factorial(n - 1);
}

console.log(add(2, 3)); // 5
console.log(multiply(2, 3)); // 6
console.log(square(4)); // 16
console.log(factorial(5)); // 120

// # 4. Arrays & Objects Basics
// Arrays: ordered collections.
// Objects: key-value pairs.

// Example
let arr = [10, 20, 30];
arr.push(40); // add at end
console.log(arr[1]); // 20

let obj = { name: "Zohaib", age: 25 };
console.log(obj.name); // Zohaib
obj.country = "Pakistan"; // add new key
console.log(obj);

// 5. ES6+ Features

// Destructuring
const [a, b] = [1, 2];
const { name, age } = { name: "Ali", age: 20 };
console.log(a, b); // 1 2
console.log(name, age); // Ali 20

//  Spread & Rest
const nums = [1, 2, 3];
const newNums = [...nums, 4, 5]; // spread
console.log(newNums); // [1,2,3,4,5]

function sum(...values) {
	// rest
	return values.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// Template Literals
const user = "Zohaib";
console.log(`Hello, ${user}!`); // Hello, Zohaib!

//  6. Time Complexity & Space Complexity (Big-O basics)

// Time Complexity: how runtime grows with input size `n`.
// Space Complexity: how memory usage grows with `n`.

// Common Big-O:

// `O(1)` → constant time (direct access)
//  `O(n)` → linear time (loop through all items)
//  `O(n²)` → quadratic (nested loops)
// `O(log n)` → logarithmic (binary search)

// Example

// O(1) - constant
function getFirst(arr) {
	return arr[0];
}

// O(n) - linear
function printAll(arr) {
	arr.forEach((item) => console.log(item));
}

// O(n²) - quadratic
function printPairs(arr) {
	arr.forEach((a) => arr.forEach((b) => console.log(a, b)));
}
