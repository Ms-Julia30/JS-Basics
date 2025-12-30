/*alert('Hello, World!');
console.log('Hi');
*/
// Show an alert message

//alert('Hello, World');

// Show something in console

/*
console.log('Hi');

// To leave a comment in one line only

/* To leave a comment
in a few lines
*/

// Variables 

// lowerCamelCase - Use lower camel case for variables and functions
// UpperCamelCase - Use upper camel case for classes and functions constructors
// UPPER_SNAKE_CASE - Use it for constances

// 1.., a...z, A...Z, _, $, 0...9 (Not at the beginning)



let userName = 'John Smith';
console.log(userName);
userName = 1;
console.log(userName);

const constValue = 10;

// const value CANNOT be changed

var anotherValue = 'string'; // old style - avoid using it

// Data types //
// Primitive data types: string: 'value', "value", `value`//

const stringVar1 = 'Hello';
const stringVar2 = "Hello";
const stringVar3 = `Hello`; // Can be moved to another line see example below//

const stringVar4 =`Hello  
beautiful
people`;

console.log(stringVar1);
console.log('store "Aliexpress"');

// numbers
// 1, 4, 5  etc.
// 20.5, -0.5 - with a dot
// 0.0000000000004 - 0.4*10^12 = 0.4e-12
// 4000000000000 - 4*10^12 = 4e12

// number: MAX_SAFE_INTEGER, MIN_SAFE_INTEGER, Infinity, NaN (Not a Number) //
// bigint

const bigintValue = 1111111111n;
console.log(bigintValue);

// boolean: +(true), -(false) //

const isOdd = true;
console.log(isOdd);

// null: null - empty box with an air

const nullValue = null;
console.log(nullValue);

// undefined: undefined - empty box

let value;
console.log(value);

// symbol: symbol() - unique identifier

const symbolValue = Symbol('id');
console.log(symbolValue);

// types of data: 7 + object 1 = 8

// object

const objectValue = {};
console.log(objectValue);

// how to identify the type of data - typeof

console.log('typeof 10:', typeof 10);
console.log('typeof objectValue:', typeof objectValue);
console.log('typeof nullValue:', typeof nullValue);
console.log('typeof 11n:', typeof 11n);
//console.log('typeof '11n':', typeof '11n');
console.log('typeof true:', typeof true);
console.log(typeof '11n');
console.log(typeof null);

// make two variables: your name and age and show them in console //

const myName = 'Yuliia';
let myAge = 28;

console.log(myAge);
console.log(myName);

let greatVal;
console.log(greatVal);

// Operations

let b = 10; // Initialization
console.log(b); // Defining / assigning 

// Mathematical operations

let c = 1 + 2; // Addition
console.log(c);

let d = 5 - 3; // Subtraction
console.log(d);

let e = 4 * 2; // Multiplication
console.log(e);

let f = 8 / 2; // Division
console.log(f);

let g = 10 % 3; // Remainder of division. The result will be 3.1. So console will show the remainder 1. 
console.log(g);

let h = 10 ** 2; // Exponentiation
console.log(h);

console.log(Math.sqrt(100)); // Square root

console.log(Math.pow(4,2)); // 10 to the power of 2

// 2 * PI * r 
// r = radius
// Find the length of the circle using a radius 10

const r = 10;
const l = 2 * Math.PI * r;
console.log(l);

console.log(4 + 8 * 0.1); // Order of operations

console.log((4 + 8) * 0.1);

// Operations with strings
// Concatenation
// 'string1' + 'string2' = 'string1string2'

/* const greeting = 'You are ';
const yourAge = prompt('How old are you?');
console.log(greeting + yourAge + ' years old');
*/
// Short operations +=, *=, -=, /=, %=, **=

let sum = 5;
sum = sum + 5; // sum += 5
console.log(sum);
sum *= 10; // sum = sum * 10;
console.log(sum);

// Increment Postfix form

sum += 1; // sum = sum + 1; OR sum++;
console.log(sum);
let x = 10;
const y = x++; // Postfix form
console.log(x);

// Increment Prefix form
sum += 1; // sum = sum + 1; OR sum++;
console.log(sum);
let w = 10;
const v = ++w; // Postfix form
console.log(w);

// The same will be with x-- and --x

