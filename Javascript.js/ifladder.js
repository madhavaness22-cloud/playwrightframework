

let num = 5;
if(num > 0){
    console.log("Positive");
} else if (num < 0){
    console.log("Negative");
} else {
    console.log("Zero")
}


let a = 10;
let b = 20;
let c = a/b;

console.log(a/b)


let num = 8;
if(num % 2 === 0){
    console.log("Even");
} else {
    console.log("Cold");
}


let a = 10, b = 20;
if(a>b){
    console.log("A is greater");
} else {
    console.log("B is greater");
}


let a = 5, b = 9, c = 3;
if(a>b && a<c){
    console.log("A is largest");
} else if (b>a && b>c){
    console.log("B is largest");
} else {
    console.log("C is largest");
}


let age = 18;
if(age >= 18){
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}


let marks = 75;
if(marks >=90){
    console.log("A");
} else if (marks >= 75){
    console.log("B");
} else if (marks >= 50){
    console.log("C");
} else {
    console.log("Fail");
}



let year = 2024;
if(year % 400 === 0){
    console.log("Leap year");
} else if (year % 100 === 0){
    console.log("Not leap year");
} else if(year % 4 === 0){
    console.log("Leap year");
} else {
    console.log("Not a leap year");
}



let temp = 35;
if(temp > 40){
    console.log("Very Hot");
} else if(temp > 30){
    console.log("Hot");
} else if(temp > 20){
    console.log("Normal");
} else {
    console.log("Cold");
}


let ch = 'A';
if(ch >= 'A' && ch <= 'Z'){
    console.log("Uppercase");
} else if(ch >='a' && ch <= 'z'){
    console.log("Lowercase");
} else if(ch >= '0' && ch <= '9'){
    console.log("Digit");
} else {
    console.log("Special character");
}



let a = 10, b = 5, op ='+';
if(op === '+'){
    console.log(a+b);
} else if(op === '-'){
    console.log(a-b);
} else if(op === '*'){
    console.log(a*b);
} else if(op === '/');{
    console.log(a/b);
}  {
    console.log("Invalid opertor");
}



let marks = 48;
if(marks >= 35){
    console.log("Pass");
} else {
    console.log("Fail");
}


let num = 55;
if(num % 5 === 0 && num % 11 === 0){
    console.log("Divisible by both");
} else if(num % 5 === 0){
    console.log("Divisible by 5 only");
} else if(num % 11 === 0){
    console.log("Divisible by 11 only");
} else {
    console.log("Not divisible");
}


let ch = 'e';
if(ch = 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u'){
    console.log("Vowel");
} else {
    console.log("Consonant");
}


let day = 3;
if(day === 1){
    console.log("Monday");
} else if(day === 2){
    console.log("Tuesday");
} else if(day === 3){
    console.log("Wednesday");
} else {
    console.log("Invalid");
}


let num = 25;
if(num >= 1 && num <= 10){
    console.log("1-10");
} else if(num <=20){
    console.log("11-20");
} else {
    console.log("Above 20");
}


let units = 120;
if(units <= 100){
    console.log(units * 5);
} else if(units <= 200){
    console.log(units * 7);
} else {
    console.log(units * 10);
}


let a = 5, b = 5, c = 5;
if(a === b && b === c){
    console.log("Equilateral");
} else if(a === b || b === c || a === c){
    console.log("Isosceles");
} else {
    console.log("Scalene");
}


let salary = 20000;
if(salary > 50000){
    console.log("Bonus: 20%");
} else if(salary > 2000){
    console.log("Bonus: 10%");
} else {
    console.log("Bonus: 5%");
}



let pass = "abc123";
if(pass.length >= 10){
    console.log("Strong");
} else if(pass.length >= 6){
    console.log("Medium");
} else {
    console.log("Weak");
}


let signal = "red";
if(signal === "red"){
    console.log("Stop");
} else if(signal === "yellow"){
    console.log("Ready");
} else if(signal === "Green"){
    console.log("Go");
} else {
    console.log("Invalid signal");
}