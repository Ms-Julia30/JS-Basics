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

/*

let userName = 'John Smith';
console.log(userName);
userName = 1;
console.log(userName);
*/

/*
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
*/

/*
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

/*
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

// Set two numbers and show their sum

/*
const a1 = prompt('Enter first number');
const a2 = prompt('Enter second number');
const aSum = a1 + a2;
console.log(a1);
console.log(a2);
console.log(aSum);
*/
// It will show concatenation because prompt returns a string. How to make it to return a Number? See below
/*
const b1 = prompt('Enter first number');
const b2 = prompt('Enter second number');
const bSum = Number(b1) + Number(b2);
console.log(bSum);
*/
// Types

/*
const c1 = Number('10');
console.log(c1);

const d1 = Number(null);
console.log(d1);

const e1 = String(200);
console.log(e1);

// Create two numbers and show their sum as a result
// Long version
/*
const f1 = prompt('Enter first number');
const performedF1 = Number(f1);
console.log(f1);

const f2 = prompt('Enter second number');
const performedF2 = Number(f2);
console.log(f2);

const fSum = Number(f1) + Number(f2);
console.log(fSum);
*/

// Short version

/*
const f1 = Number(prompt('Enter first number'));
const f2 = Number(prompt('Enter second number'));
const fSum = f1 + f2;
console.log(fSum);
*/
// Instead of the word Number we can use the sign + before prompt

/*

const g1 = +prompt('Enter first number');
const g2 = +prompt('Enter second number');
const g3 = +prompt('Enter third number');
const gSum = g1 * g2 * g3;
console.log(gSum);
*/

// HomeWork

//1) Створіть дві змінні a  та b. Виведіть у консоль результат їх множення.

const a = 5;
const b = 10;
const multiplicationResult = a * b;
console.log(multiplicationResult);

// 2) Створіть дві змінні c  та d. Виведіть у консоль результат ділення першого на друге.

const c = 10;
const d = 2;
const divisionResult = c / d;
console.log(divisionResult);

// 3) Створіть дві змінні e  та f. Виведіть у консоль результат додавання.

const e = 10;
const f = 5;
const additionResult = e + f;
console.log(additionResult);

// 4) Визначте змінні зі значеннями 11, true, "java script", "100"  і виведіть їх в консоль.

const var1 = 11;
const var2 = true;
const var3 = "java script";
const var4 = "100";

console.log(typeof var1);
console.log(typeof var2);
console.log(typeof var3);
console.log(typeof var4);

/* 5) *Переробіть наведений код так, щоб у ньому використовувалися операції +=, -=, *=, /=, ++, --
let num = 1;
num = num + 11;
num = num – 11;
num = num * 11;
num = num / 11;
num = num + 1;
num = num – 1;
*/

let num = 1;
num += 11;
num -= 11;
num *= 11;
num /= 11;
num++;
num--;
console.log(num);

/* Завдання на введення/виведення (вводити з допомогою prompt, виводити з допомогою alert або console.log або на сторінку):

1) Запитати число у користувача, піднести його до квадрату і вивести результат.
*/

const w = +prompt('Enter a number to square it');
const squaredResult = w ** 2;
console.log(squaredResult);

/*
2) Вивести середнє арифметичне двох чисел. Числа запитувати у користувача
*/

const num1 = +prompt('Enter first number');
const num2 = +prompt('Enter second number');
const averageResult = (num1 + num2) / 2;
console.log(averageResult);

/*
3) Перевести кількість хвилин на секунди та вивести результат. Число хвилин запитувати у користувача. 
*/

const minutes = +prompt('Enter number of minutes to convert it to seconds');
const seconds = minutes * 60;
console.log(seconds);

/*
4) Створіть змінну greeting зі значенням 'Hello,' і оголосіть змінну userName. Запитайте ім'я користувача та внесіть це значення у змінну userName. Виведіть повідомлення з привітанням, наприклад, 'Hello, Vasya!'. (згадайте про конкатенацію). 
*Додайте в розмітку отриманий рядок в елемент p.
*/

const greeting = 'Hello, ';
let userName = prompt('What is your name?');
usernameResult = greeting + userName + '!';
console.log(usernameResult);

const outputElement = document.getElementById('output');
outputElement.textContent = usernameResult;