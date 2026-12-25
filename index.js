// chap 2
// task 1
var username;
var myname = "Yashfeen Iqbal"
// task 2
var message
message = "Hello world"
alert(message)
// task 3
var stname = "jhone Doe"
alert(stname)
var age ="15 years old"
alert(age)
var course = "Certified Mobile Application Development"
alert(course)
// task 4
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP"
alert(pizza)
// task 5
var email = "example@example.com"
alert("my email address is" + email)
// task 6
var book = "A smarter way to learn JavaScript"
alert("I am trying to learn from the Book " + book)
// task 7 in webpage
document.write("Yay! I can write HTML content through JavaScript")
// task 8
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design)
document.write(design)

// chap 2
// task 1
var age = "18"
alert("I am " + age + " Years old")
// task 2
var visit = 14;
alert("You have visited this site " + visit + " times");
// task 2
var birthyear = 2008
document.write("<br>My birth year is" + birthyear)
document.write("<br>Data type of my decleared variable is" + typeof birthyear)

// task 3
var visitorname = 'John Doe'
var product = "T-shirt"
var quantity = "5"
document.write("<br>" + visitorname + "orderd" + quantity  + product + "(s) on xyz Clothing store")

// CHAP 3

// task 1
var age, course,date 

// task 2
var userName;
var my_age;
var $price;
var _value;
var number1;
// task 3
// var 1name;
// var my-name;
// var var;
// var user name;
// var @price;
// task 4
document.write("<h3>Rules for naming JS variables</h3>");

document.write("Variable names can only contain letters, numbers, $ and _. For example $my_1stVariable<br>");

document.write("Variable names must begin with a letter, $ or _. For example $name, _name or name<br>");

document.write("Variable names are case sensitive<br>");

document.write("Variable names should not be JS keywords");

// chap 5
// task 1
var num1 = 5;
var num2 = 8;
var sum = num1 + num2;

document.write(sum);
// task 2
var num1 = 15;
var num2 = 6;

document.write(num1 - num2 + "<br>");
document.write(num1 * num2 + "<br>");
document.write(num1 / num2 + "<br>");
document.write(num1 % num2);
// task 3
var number;
document.write(number + "<br>");

number = 8;
document.write(number + "<br>");

number++;
document.write(number + "<br>");

number = number + 3;
document.write(number + "<br>");

number--;
document.write(number + "<br>");

var remainder = number % 3;
document.write(remainder);
// task 4
var ticketPrice = 800;
var totalCost = ticketPrice * 7;

document.write(totalCost);
// task 5
var number = 4;

document.write(number + " x 1 = " + number * 1 + "<br>");
document.write(number + " x 2 = " + number * 2 + "<br>");
document.write(number + " x 3 = " + number * 3 + "<br>");
document.write(number + " x 4 = " + number * 4 + "<br>");
document.write(number + " x 5 = " + number * 5 + "<br>");
document.write(number + " x 6 = " + number * 6 + "<br>");
document.write(number + " x 7 = " + number * 7 + "<br>");
document.write(number + " x 8 = " + number * 8 + "<br>");
document.write(number + " x 9 = " + number * 9 + "<br>");
document.write(number + " x 10 = " + number * 10);
// task 6
var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;

document.write(fahrenheit + "<br>");

var fahrenheit2 = 70;
var celsius2 = (fahrenheit2 - 32) * 5 / 9;

document.write(celsius2);
// task 6
var price1 = 650;
var price2 = 100;
var quantity$1 = 3;
var quantity$2 = 7;
var shippingCharges = 100;

var totalCost = (price1 * quantity1) + (price2 * quantity2) + shippingCharges;

document.write(totalCost);
// task 7
var totalMarks = 980;
var marksObtained = 804;

var percentage = (marksObtained / totalMarks) * 100;

document.write(percentage + "%");
// task 8
var totalCurrency = (10 * 104.80) + (25 * 28);

document.write(totalCurrency);
// task 9
var number = 10;

var result = ((number + 5) * 10) / 2;

document.write(result);
// task 10
var currentYear = 2026;
var birthYear = 2007;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write(age1 + " or " + age2);
// task 11
var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write(circumference + "<br>");
document.write(area);
// task 12
var favouriteSnack = "Chocolate";
var currentAge = 18;
var maximumAge = 65;
var amountPerDay = 3;

var totalSnacks = (maximumAge - currentAge) * amountPerDay;

document.write(totalSnacks);