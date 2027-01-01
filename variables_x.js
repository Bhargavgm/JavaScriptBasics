//var example in JS
//Note: Var is a old way of declaring variables in JS. It is not recommended to use var in modern JS code. Instead, use let or const for variable declarations.
var name = "Bhargav";

console.log(name);

 name = "Vayu";
console.log(name);


//let example in JS
//Note: Let is a modern way of declaring variables in JS. It is recommended to use let for variable declarations. It is added in 2015 and is block scoped. It is not hoisted like var. It is not allowed to declare a variable with the same name in the same scope.
//Note_2: We can able to reassign the value of a variable declared with let. But we cannot redeclare the variable with the same name in the same scope.
let city = "Amaravathi";
console.log(city);

//const example in JS
//Note: Const is a modern way of declaring variables in JS. It is recommended to use const for variable declarations. It is added in 2015 and is block scoped. It is not hoisted like var. It is not allowed to declare a variable with the same name in the same scope.
//Note_2: We cannot able to reassign the value of a variable declared with const. But we can change the properties of an object declared with const.
const pi = 3.14;
console.log(pi);