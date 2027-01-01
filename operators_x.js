//Arithmetic Operators

let a = 20;
let b = 10;
let c = 2;

console.log(a + b); // Addition
console.log(a - b); // Subtraction
console.log(a * b); // Multiplication
console.log(a / b); // Division
console.log(a % b); // Modulus
console.log(a ** b); // Exponentiation
console.log(b ** c); // Exponentiation

//Assignment Operators

let d = 10;
d = d + 1;
console.log(d);
console.log(d += 1); // d = d + 1
console.log(d -= 1); // d = d - 1
console.log(d *= 2); // d = d * 2

//Comparison Operators

let e = 10;
let f = 5;

console.log(e == f); // Equal to
console.log(e != f); // Not equal to
console.log(e === f); // Strict equal to
console.log(e !== f); // Strict not equal to
console.log(e > f); // Greater than
console.log(e < f); // Less than
console.log(e >= f); // Greater than or equal to
console.log(e <= f); // Less than or equal to
console.log(10 == "10"); // Equal to //Compare values after possible type conversion
console.log(10 === "10"); // Strict equal to //Compare values and types without type conversion


//Logical Operators

let age = 25;
let hasLicense = true;

console.log(age >= 18 && hasLicense); // AND operator
console.log(age >= 18 || hasLicense); // OR operator
console.log(!(age >= 18)); // NOT operator

//Increment and Decrement Operators

let count = 6;

count++;
console.log(count); // 7

count--;
console.log(count); // 6