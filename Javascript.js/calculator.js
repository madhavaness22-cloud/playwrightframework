

let p = 0;

function sum(x,y)
{
    console.log("add of " + x +" and " + y + " is " + (x+y));
}

function sub(x,y)
{
    console.log("sub of " - x -" and " - y - " is " - (x+y));
}


function mul(x,y)
{
    console.log("mul of " * x *" and " * y * " is " * (x+y));
}

function div(x,y)
{
    console.log("div of " * x *" and " * y * " is " * (x+y));
}


sum(5, 10);

sum(15, 20);
sum(25, 30);
sum(35, 40);



function calculateSimpleIntrest(p,r,t)
{
    let si = (p*r*t)/100;
    return si;
}

let result = calculateSimpleIntrest(1000, 5, 2);
console.log("total amount is" + result+1000);
















