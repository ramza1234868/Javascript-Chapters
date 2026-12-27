// CHAPTER 5

var a = 3;
var b = 5;
var sum = a + b;
console.log("Sum of " + a + " and " + b + " is " + sum);


console.log("Subtraction of " + a + " and " + b + " is " + (a - b));
console.log("Multiplication of " + a + " and " + b + " is " + (a * b));
console.log("Division of " + a + " and " + b + " is " + (a / b));
console.log("Modulus of " + a + " and " + b + " is " + (a % b));


var num;
console.log("Value after variable declaration is " + num);
num = 5;
console.log("Initial value: " + num);
num++;
console.log("Value after increment is: " + num);
num = num + 7;
console.log("Value after addition is: " + num);
num--;
console.log("Value after decrement is: " + num);
console.log("The remainder is : " + (num % 3));

// Movie ticket
var ticketPrice = 600;
console.log("Total cost to buy 5 tickets to a movie is " + (ticketPrice * 5) + "PKR");

// Table of 4
var table = 4;
console.log("Table of " + table);
console.log(table + "x1=" + table * 1);
console.log(table + "x2=" + table * 2);
console.log(table + "x3=" + table * 3);
console.log(table + "x4=" + table * 4);
console.log(table + "x5=" + table * 5);
console.log(table + "x6=" + table * 6);
console.log(table + "x7=" + table * 7);
console.log(table + "x8=" + table * 8);
console.log(table + "x9=" + table * 9);
console.log(table + "x10=" + table * 10);

// Temperature Converter
var celsius = 25;
console.log(celsius + "°C is " + ((celsius * 9 / 5) + 32) + "°F");
var fahrenheit2 = 70;
console.log(fahrenheit2 + "°F is " + ((fahrenheit2 - 32) * 5 / 9) + "°C");

//  Shopping Cart
var price1 = 650, quantity1 = 3, price2 = 100, quantity2 = 7, shipping = 100;
console.log("Shopping Cart");
console.log("Price of item 1 is " + price1);
console.log("Quantity of item 1 is " + quantity1);
console.log("Price of item 2 is " + price2);
console.log("Quantity of item 2 is " + quantity2);
console.log("Shipping Charges " + shipping);
console.log("Total cost of your order is " + ((price1 * quantity1) + (price2 * quantity2) + shipping));

//  Marks Sheet
var totalMarks = 980, obtainedMarks = 804;
console.log("Marks Sheet");
console.log("Total marks: " + totalMarks);
console.log("Marks obtained: " + obtainedMarks);
console.log("Percentage: " + ((obtainedMarks / totalMarks) * 100) + "%");

//  Currency in PKR
console.log("Currency in PKR");
console.log("Total Currency in PKR: " + ((10 * 104.80) + (25 * 28)));


var number = 10;
console.log("Result: " + (((number + 5) * 10) / 2));

// Age Calculator
var currentYear = 2016, birthYear = 1992;
console.log("Age Calculator");
console.log("Current Year: " + currentYear);
console.log("Birth Year: " + birthYear);
console.log("Your Age is: " + (currentYear - birthYear));

//  The Geometrizer
var radius = 20;
console.log("The Geometrizer");
console.log("Radius of a circle: " + radius);
console.log("The circumference is: " + (2 * 3.142 * radius));
console.log("The area is: " + (3.142 * radius * radius));

//  Lifetime Supply Calculator
var snack = "chocolate chip", currentAge = 15, maxAge = 65, perDay = 3;
console.log("The Lifetime Supply Calculator");
console.log("Favourite Snack: " + snack);
console.log("Current age: " + currentAge);
console.log("Estimated Maximum Age: " + maxAge);
console.log("Amount of snacks per day: " + perDay);
console.log("You will need " + ((maxAge - currentAge) * perDay) + " " + snack + " to last you until the ripe old age of " + maxAge);