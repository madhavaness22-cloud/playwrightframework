
console.log("Welcome Madhavan")

let num = 5;
if(num >=0)
{
    console.log("Postive");
}
if(num <0)
{
    console.log("Negative")
}










let a = 10, b = 25, c = 15;
if(a>b && a>c)
{
    console.log("A is largest")
}
if(b>a && b>c)
{
    console.log("B is largest")
}
if(c>a && c>b)
{
    console.log("C is largest")
}

let year = 2024;
if(year % 4 === 0)
{
    console.log("Leap year")
}

{
    console.log("Not a leap year")
}

let age = 18;
if (age >=18)
{
    console.log("Eligible to vote")
}
if(age<18)
{
    console.log("Not eligible")
}

let marks = 35;
if(marks > 35){
    console.log("Pass")
}
if(marks < 35)
{
    console.log("Fail")
}


let marks = 85;
if(marks >= 90)
{
    console.log("Grade A")
}
if(marks >=75 && marks < 90)
{
    console.log("Grade B");
}
if(marks >= 50 && marks < 75)
{
    console,log("Grade C")
}
if(marks < 50)
{
    console.log("Fail")
}


let num = 20;
if(num % 5 === 0)
{
    console.log("Divisible by 5")
}
if(num % 5  == 0) 
{
    console.log("Not divisible")
}


let num = 0
if(num === 0)
{
    console.log("Zero")
}



let a = 5, b = 3;
let op = "+";
if(op === "=")
{
    console.log("a+b")
}

let num = 21;
if(num % 3 === 0 && num % 7 === 0)
{
    console.log("Multiple of 3 and 7")
}

let temp = 35
if(temp > 30) console.log("Hot");
if(temp <= 30 && temp > 15) console.log("Moderate");
if(temp <= 15) console.log("Cold")


    let user = "admin";
    let pass = "1234";
    if(user === "admin" && pass === "1234")
    {
        console.log("Login success")
    }
    if(!(user === "admin" && pass === "1234"));
    {
        console.log("Login Failed")
    }


    let num = 123;
    if(num >= 100 && num <= 999)
    {
        console.log("3-digit number")
    }



    
    let password = "abc12345";
    if(password.length = 8)
    {
        console.log("Strong password");
    }
    if(password.length < 8)
    {
        console.log("Weak password")
    }

    

    let num = 15;
    if(num >= 10 && num <= 20)
    {
        console.log("In range")
    }


    let day = "Sunday";
    if(day === "Saturday" || day === "Sunday")
    {
        console.log("Weekned");
    }
    if(day === "Saturday" || day === "Sunday")
    {
        console.log("Weekday");
    }



    let areaofcircle=(r)=>{
        let pie=3.14
        return pie*r*r
    }
       console.log(AreaofCircle(3));



    let pi = 5000
    let rate = 5
    let time = 8

    let si = (pi*rate*time)/100

    console.log(si)