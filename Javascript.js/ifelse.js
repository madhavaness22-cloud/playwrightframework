

let num = 10;
if(num % 2 === 0){
    console.log("Even");
} else {
    console.log("Odd")
}


let num1 = -5;
if(num1 > 0){
    console.log("Positive");
} else if (num1 <0){
    console.log("Negative");
} else {
    console.log("Zero");
}


let a = 10, b = 20;
if(a>b){
    console.log("A is greater");
} else {
    console.log("B is greater")
}


let a =5, b = 10, c = 8;
if(a>b && a>c){
    console.log("A is greater");
} else if (b>c){
    console.log("B is greater");
} else {
    console.log("C is greater")
}


let age = 18;
if(age >= 18){
    console.log("Eligible to vote");
} else {
    console.log("Not eligible")
}


let year = 2024;
if((year % 4 === 0 && year % 100  == 0) || year % 400 === 0){
    console.log("Leap year");
} else {
    console.log("Not a leap year");
}



let marks = 75;
if(marks >= 90){
    console.log("A");
} else if(marks >=75){
    console.log("B");
} else if(marks >= 50){
    console.log("C");
} else {
    console.log("Fail")
}


let num = 25;
if(num % 5 === 0){
    console.log("Divisible ");
} else {
    console.log("Not divisible")
}


let ch = 'a';
if(ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u'){
    console.log("Vowel");
} else {
    console.log("Consonant")
}


let a = 10, b = 5;
let op = '+';
if(op === '+'){
    console.log(a+b);
} else if (op === '-'){
    console.log(a-b);
} else if (op === '*'){
    console.log(a*b);
} else if (op === '/'){
    console.log(a/b);
} else {
    console.log("Invalid operator")
}


let marks = 40;
if(marks >= 35){
    console.log("Pass");
} else {
    console.log("Fail")
}


let temp = 35;
if(temp > 30){
    console.log("Hot");
} else {
    console.log("Cool");
}


let num = 15;
if(num % 3 === 0 && num % 5 === 0){
    console.log("Multiple of both 3 and 5");
} else {
    console.log("Not multiple of both")
}


let ch = 'A';
if(ch >= 'A' && ch <='Z'){
    console.log("Uppercase");
} else {
    console.log("Lowercase");
}


let num = 45;
if(num >= 0 && num <= 9){
    console.log("Single digit");
} else {
    console.log("Multiple digits")
}


let num = -1;
if(num < 0){
    console.log(-num);
} else {
    console.log(num);
}


let a = 60, b = 60, c = 60;
if(a+b+c === 180){
    console.log("Valid triangle");
} else {
    console.log("Invalid triangle");
}


let salary = 20000;
if(salary > 30000){
    console.log("Bonus: 5000");
} else {
    console.log("Bonus: 2000");
}


let day = "Sunday";
if(day === "Saturday" || day === "Sunday"){
    console.log("Weekend");
} else {
    console.log("Weekday");
}


let username = "admin";
let password = "1234";
if(username === "admin" && password ==="1234");{
    console.log("Login successful");
}  {
    console.log("Invalid credentials");
}