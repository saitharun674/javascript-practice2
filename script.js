//  Task 1 : Variables – Student Details

let studentName = "Tharun";
const course = "Computer Science";
var age = 23;
let mark = 85;


console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Course:", course);
console.log("Mark:", mark);



// Task 2 User Input




let name = prompt("Enter your name:");
let userage = prompt("Enter your age:");


console.log("Name:", name);

// Display age using alert

alert("userAge: " + userage);



// Task 3 : Data Types


// String
let name1= "John";
 
// Number
let age1 = 20;
 
// Boolean
let isStudent = true;
 
// Undefined
let address;
 
// Null
let phoneNumber = null;
 

console.log("String:", name1);
console.log("Type:", typeof name1);
 
console.log("Number:", age1);
console.log("Type:", typeof age1);
 
console.log("Boolean:", isStudent);
console.log("Type:", typeof isStudent);
 
console.log("Undefined:", address);
console.log("Type:", typeof address);
 
console.log("Null:", phoneNumber);
console.log("Type:", typeof phoneNumber);




// Task 4 : Array : shopping list

 
let products = ["Shirt", "Pant", "Shoes", "Watch", "Bag", "Cap"];
 

console.log("First product:", products[0]);

 
console.log("Third product:", products[2]);

 
console.log("Last product:", products[products.length - 1]);
 

console.log("Complete array:", products);



// Task 5 : Object : Employee Details



// Employee Details Object
let employee = {
    name: "Tharun",
    age: 23,
    role: "Software Developer",
    salary: 45000
};
 
// Print each property separately
console.log("Name:", employee.name);
console.log("Age:", employee.age);
console.log("Role:", employee.role);
console.log("Salary:", employee.salary);
 

// Task 6 : Arithmetic operator -Bill Calculator



// Product details

let price = 500;
let quantity = 3;
 
// Calculate total price

let totalPrice = price * quantity;
 
// Discount

let discount = 100;
 
// Calculate final amount

let finalAmount = totalPrice - discount;
 


console.log("Product Price:", price);
console.log("Quantity:", quantity);
console.log("Total Price:", totalPrice);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);
 
// Using + and /

console.log("Price + Quantity:", price + quantity);
console.log("Price / Quantity:", price / quantity);



// Task 7 : Comaparison Operators



console.log("25 > 20:", 25 > 20);
 
console.log("15 < 10:", 15 < 10);
 
console.log('50 == "50":', 50 == "50");
 
console.log('50 === "50":', 50 === "50");
 
console.log('100 != "100":', 100 != "100");
 
console.log('100 !== "100":', 100 !== "100");



// Task 8 : Logical Operators


console.log(10 > 5 && 20 > 15 || 5 > 10);

        //  (T && T) = T || F = T
 
console.log(10 < 5 || 20 >= 20 && 5 == "5");
        
         // (F || T = T && T = T )
 
console.log(15 === "15" || 10 > 5 && 8 < 3);

        // (F || T = T && F = F )
 
console.log(20 >= 20 && 5 !== "5" || 10 < 5);

         // (T && F  = T || F = T )
 
console.log(25 < 20 || 30 == "30" && 10 >= 10);

        // ( F || T = T && T = T)




// TASK 9 : TERNARY OPERATOR LOGIN 


let passwordCorrect = true;
 
let message = passwordCorrect ? "Login successful" : "Invalid password";
 
console.log(message);



// Task 10: Type Casting - Marks



let mark1 = "80";
let mark2 = "70";
 
// Convert strings into numbers

let num1 = Number(mark1);
let num2 = Number(mark2);
 
// Calculate total

let total = num1 + num2;
 
console.log("Mark 1:", num1);
console.log("Mark 2:", num2);
console.log("Total:", total);



// Task 11 : voting eligibility



let age2 = 20;
 
if (age2 >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote");
}


let age3 = 17;
 
if (age3 >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote");
}


// Task 12 : Student Grade
 


let marks = 85;
 
if (marks > 100 || marks < 0) {

    console.log("Invalid Marks");

} else if (marks >= 90) {

    console.log("A Grade");

} else if (marks >= 75) {

    console.log("B Grade");

} else if (marks >= 50) {

    console.log("C Grade");

} else {
    console.log("Fail");
}

// Task 13 : Time Greeting 


let time = 15;
 
if (time >= 1 && time <= 6) {

    console.log("Early Morning");

} else if (time >= 7 && time <= 12) {

    console.log("Good Morning");

} else if (time >= 13 && time <= 15) {

    console.log("Good Afternoon");

} else if (time >= 16 && time <= 19) {

    console.log("Good Evening");

} else if (time >= 20 && time <= 24) {

    console.log("Good Night");

} else {

    console.log("Invalid Time");
}



// Task 14 : Nestef if - job eligibility



let age4 = 25;
let height = 175;
let weight = 75;
 
if (age4 >= 21) {
    if (height >= 170) {
        if (weight >= 70) {
            console.log("Candidate is eligible");
        } else {
            console.log("Not eligible: Weight must be 70 kg or above");
        }
    } else {
        console.log("Not eligible: Height must be 170 cm or above");
    }
} else {
    console.log("Not eligible: Age must be 21 or above");
}



// Task 15 : Switch - Traffic Light


let trafficLight = "green";
 
switch (trafficLight) {
    case "red":
        console.log("Stop the vehicle");
        break;
 
    case "yellow":
        console.log("Get ready");
        break;
 
    case "green":
        console.log("Go");
        break;
 
    default:
        console.log("Invalid traffic light");
}
 
 
 
 
 
 
 
 



 
 