// CHAPTER 6

var a = 10;
console.log("Result:");
console.log("The value of a is: " + a);
console.log("............................");

console.log("The value of ++a is: " + (++a));
console.log("Now the value of a is: " + a);

console.log("The value of a++ is: " + (a++));
console.log("Now the value of a is: " + a);

console.log("The value of --a is: " + (--a));
console.log("Now the value of a is: " + a);

console.log("The value of a-- is: " + (a--));
console.log("Now the value of a is: " + a);


var a = 2, b = 1;
var result = --a - --b + ++b + b--;
console.log("a is " + a);
console.log("b is " + b);
console.log("result is " + result);


var userName = prompt("Enter your name");
console.log("Hello " + userName + ", welcome!");




var tableNumber = +prompt("Enter a number", 5);
console.log("Table of " + tableNumber);
console.log(tableNumber + "x1=" + tableNumber * 1);
console.log(tableNumber + "x2=" + tableNumber * 2);
console.log(tableNumber + "x3=" + tableNumber * 3);
console.log(tableNumber + "x4=" + tableNumber * 4);
console.log(tableNumber + "x5=" + tableNumber * 5);
console.log(tableNumber + "x6=" + tableNumber * 6);
console.log(tableNumber + "x7=" + tableNumber * 7);
console.log(tableNumber + "x8=" + tableNumber * 8);
console.log(tableNumber + "x9=" + tableNumber * 9);
console.log(tableNumber + "x10=" + tableNumber * 10);


var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");
var totalMarks = 100;
var obtained1 = +prompt("Enter obtained marks for " + subject1);
var obtained2 = +prompt("Enter obtained marks for " + subject2);
var obtained3 = +prompt("Enter obtained marks for " + subject3);
var totalObtained = obtained1 + obtained2 + obtained3;
var totalAll = totalMarks * 3;
var percentage = (totalObtained / totalAll) * 100;

console.log("Subject | Total Marks | Obtained Marks | Percentage");
console.log(subject1 + " | " + totalMarks + " | " + obtained1 + " | " + obtained1 + "%");
console.log(subject2 + " | " + totalMarks + " | " + obtained2 + " | " + obtained2 + "%");
console.log(subject3 + " | " + totalMarks + " | " + obtained3 + " | " + obtained3 + "%");
console.log("Total | " + totalAll + " | " + totalObtained + " | " + percentage + "%");