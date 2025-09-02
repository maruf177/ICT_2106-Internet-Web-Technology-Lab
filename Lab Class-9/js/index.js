var a=10;
document.write("The value of a is: " + a);
var a=20;
document.write("<br>The value of b is: " + a);
// This will overwrite the previous value of a
// let a=30;
// This will throw an error because 'let' cannot be redeclared
let b = 40; 
document.write("<br>The value of a is: " + b);

// type casting

// string to number
let s="100";
let n=Number(s);
document.write("<br>The value of n is: " + n);

// string to float
let f="100.50";
let fl=parseFloat(f);
document.write("<br>The value of fl is: " + fl);

// number to string
let m=200;
let str=String(m);
document.write("<br>The value of str is: " + str);

// toFixed() method formats a number using fixed-point notation
let x=12.11234
x.toFixed(2); // returns "12.11"
document.write("<br>The value of x is: " + x.toFixed(2));

//user input
let userInput = prompt("Enter a number:");
document.write("<br> <p style='color:red;'>The user input is: " + userInput + "</p>");
