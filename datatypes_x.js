//String datatype example
let name = "Bhargav";
let city = "Amaravathi";

console.log(name);
console.log(city);
console.log(typeof name);
console.log(typeof city);

//Number datatype example

let age = 27;
let salary = 50000;
let pincode = 522237;

console.log(age);
console.log(salary);
console.log(pincode);
console.log(typeof age);
console.log(typeof salary);
console.log(typeof pincode);

//Boolean datatype example

let isFaculty = true;
let isStudent = false;

console.log(isFaculty);
console.log(isStudent);
console.log(typeof isFaculty);
console.log(typeof isStudent);


//Unidentified datatype example

let course;
console.log(course);
console.log(typeof course);

//Null datatype example

let courseName = null;
console.log(courseName);
console.log(typeof courseName);
console.log(typeof null);
console.log(typeof {}); //another way to check the datatype of null is by using typeof {} which will return object


//BigInt datatype example

let number = 1234567890123456789012345678901234567890n;
console.log(number);
console.log(typeof number);


//Symbol datatype example

let symbol = Symbol("This is a symbol");
console.log(symbol);
console.log(typeof symbol);



//Non-primitive datatype example


//array datatype example

let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits);

//for specific index
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

console.log(typeof fruits);



//object datatype example

let person = {
    name: "Bhargav",
    age: 27,
    city: "Amaravathi"
};
console.log(person);
//specific property
console.log(person.name);
console.log(person.age);
console.log(person.city);

console.log(typeof person);

//function datatype example

function greet() {
    console.log("Hello Bhargav");
}
greet();
console.log(typeof greet);
