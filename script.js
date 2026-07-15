// // Ask the User for Name
// let Name = prompt("Enter your name")

// // Ask the User for Age
// let Age = prompt("Enter your Age")

// // Print the value in the console
// console.log("My name is "+ Name);
// console.log("I am "+ Age + "years old");

// // Ask the User if they completed thier Degree
// let isDegreeCompleted = confirm("Did you completed your Degree");

// // Check the user's response 
// if (isDegreeCompleted) {
//    console.log("Degree completed");
// } else {
//     console.log("Degree Not Completed");
// }

// // Create the Variables
// let mobilePrice = 15000;
// let discount = 2000;

// // Find the final price
// let finalPrice = mobilePrice - discount;

// // Print the result
// console.log("Final Price: "+ finalPrice);

// // Ask the User for age
// let age = prompt("Enter your age")

// // Check if the user is eligiblity to Vote
// if (age >= 18) {
//     console.log("Eligible for Vote");
// } else {
//     console.log("Not Eligible");
// }

// // Create an array
// let cart = [
//     "Rice",
//     "Milk",
//     "Sugar",
//     "Tea Powder"
// ];
// // Print the first product
// console.log("First Product: "+ cart[0]);

// // Print the last Product
// console.log("Last Product: "+ cart [cart.length -1]);

// // Print the total number of Products
// console.log("Total Products:" + cart.length);

// // Create the object
// let student = {
//     name: "Sathishkumar",
//     age: 20,
//     Course:"MERN"
// };

// // Print the student name
// console.log("Student Name: " + student.name);

// //Print the student course
// console.log("Student Course: " + student.Course);

// // Create the Variable 
// let Salary = 25000;
// let bonus = 5000;

// // Find the total salary
// let totalSalary = Salary + bonus

// // Print the result 
// console.log("Total Salary: " +totalSalary);

// // Create username and password
// let username ="admin";
// let password = "1234";

// // Ask the User for username and password
// let userNameInput = prompt("Enter Username");
// let passwordInput = prompt ("Enter Password");

// // Check the credentials
// if(userNameInput === username && passwordInput === password) {
//     console.log("Login Successfull");
// } else {
//     console.log("Invalid Credentials");
// }

// // Create Variables
// let foodprice = 350;
// let deliverycharge = 50;

// //Calculate Total Bill
// let totalBill = foodprice + deliverycharge;

// // Calculate GST (5%)
// let gst = totalBill * 5 / 100;

// // Calculate Grand Total
// let grandTotal = totalBill + gst

// // Print the results
// console.log("Total Bill:" + totalBill);
// console.log("GST (5%):" + gst)
// console.log("Grand Total:" + grandTotal);

// // Create the Object
// let Product = {
//     name: "Laptop",
//     price: "50000",
//     brand: "ASUS",
//     stock: "True"
// };

// // Print the Product details
// console.log("Product name:"+ Product.name);
// console.log("Brand: "+ Product.brand);
// console.log("Price:" + Product.price);
// console.log("Stock Available: "+ Product.stock);

// // Ask if the user is Present 
// let isPresent = confirm("Present?");

// // Check the response
// if (isPresent) {
//     console.log("Attendance Marked");
// } else {
//     console.log("Absend");
// }

// // Ask the user for current balance 
// let balance = Number(prompt("Enter Current Balance:"));

// // Ask the user for withdraw amount
// let withdraw = Number(prompt("Enter Withdraw Amount:"));

// // Check if withdraw is possiable
// if (withdraw <= balance) {
//     let remainingBalance = balance - withdraw;
//     console.log("Transaction Successful");
//     console.log("Remaining Balance:" + remainingBalance);
// } else {
//     console.log("Insufficient Balance");
// }

// // Create an Object
// let Employee = {
//     name: "Sathishkumar",
//     age: 22,
//     department: "IT",
//     Salary: 10000
// };

// // Print employee details
// console.log("Employee Name:" + Employee.name);
// console.log("Employee Age:" + Employee.age);
// console.log("Department: "+ Employee.department);
// console.log("Annual Salary:" + Employee.Salary);

// // Check employee salary
// if (Employee.Salary > 30000) {
//     console.log("Senior Employee");
// } else {
//     console.log("Junior Employee");
// }


// // Emloyee Login Eligibility

// //Get input from user(
// let employeeAge = Number(prompt("Enter the Employee age"));
// let employeeHasID = prompt("Do you have an Employee ID? (true/false)") === "true";
// let employeeAttendance = Number(prompt("Enter the Attendance Percentage"));

// // Check eligibility
// if (
//     employeeAge >= 18 &&
//     employeeHasID &&
//     employeeAttendance >= 75
// ) {
//     console.log("Employee is allowed to enter the office");
//     alert("Access Granted")
// } else {
//     console.log("Employee is NOT allowed to enter the office");
//     alert("Access Denied");
// }

// // Student Grade System

// // Get Marks from the User
// let marks = Number(prompt("Enter Student Marks:"));

// // Check grade
// if (marks >= 90 && marks <= 100) {
//     console.log("Grade A+");
//     alert("Grade A+");
// } else if (marks >= 80 && marks <= 89) {
//     console.log("Grade A");
//     alert("Grade A");
// } else if (marks >= 70 && marks <= 79) {
//     console.log("Grade B");
//     alert("Grade B");
// } else if (marks >= 60 && marks <= 69) {
//     console.log("Grade C");
//     alert("Grade C");
// } else if (marks >= 0 && marks < 60) {
//     console.log("Fail");
//     alert("Fail");
// } else {
//     console.log("Invalid Marks! Please enter marks between 0 and 100.");
//     alert("Invalid Marks");
// }

// // ATM Withdrawal

// // Initial Balance
// let atmBalance = 5000;

// // Get Withdrawal amount from the user 
// let WithdrawalAmount = Number(prompt("Enter Withdrawal Amount"));

// // Check the conditions 
// if (WithdrawalAmount <= atmBalance && WithdrawalAmount % 100 === 0) {
//     atmBalance = atmBalance - WithdrawalAmount;

//     console.log("Transaction Successfull");
//     console.log("Remaining Balance:" + atmBalance);
//     alert("Trasnacton Successful\nRemaining Balance:" + atmBalance)

// } else {
//     console.log("Transaction Failed");
//     if (WithdrawalAmount > atmBalance) {
//         console.log("Insufficient Balance");
//         alert("Insufficient Balance");
//     } else {
//         console.log("Withdrawal amount should be a multiple of 100");
//         alert("Withdrawal amount should be a multiple of 100");
//     }
// }

// // Food Ordering App

// // Get User's Choice
// let foodChoice = Number(prompt(
//     "Food Menu\n" +
//     "1.Pizza\n" +
//     "2.Burger\n" +
//     "3.Shawarma\n" +
//     "4.Biryani\n" +
//     "5.Juice\n\n" +
//     "Enter your Choice (1-5):"
// ));

// // Get user's Statement 
// switch (foodChoice) {
//     case 1:
//         alert("You Ordered Pizza")
//         console.log("You Ordered Pizza");
//         break;

//         case 2:
//             alert("You Ordered Burger");
//             console.log("You Ordered Burger");
//             break;

//             case 3:
//                 alert("You Ordered Shawarma");
//                 console.log("You Ordered Shawarma");
//                 break;
                
//                 case 4:
//                     alert("You Ordered Biryani");
//                     console.log("You Ordered Biryani");
//                     break;
                    
//                     case 5:
//                         alert("You Ordered Juice");
//                         console.log("You Ordered Juice");
//                         break;

//                         default:
//                             alert("Invalid Choice");
//                             console.log("Invalid Choice");

// }

// // E-Commerce Discount 

// // Get input from the user 
// let purchaseAmount = Number(prompt("Enter the purchase Amount:"));
// let isPremiumUser = prompt("Are you a Premium User? (yes/no)").toLocaleLowerCase

// let ecommerceDiscount = 0;
// let ecommercefinalPrice = 0;

// // Check discount
// if (purchaseAmount > 5000 && isPremiumUser === "yes") {
//     ecommerceDiscount = purchaseAmount * 20 / 100;
// } else {
//     ecommerceDiscount = purchaseAmount * 10 / 100;
// }

// // Calculate final Price
// ecommercefinalPricefinalPrice = purchaseAmount - ecommerceDiscount

// // Display result
// console.log("Original Price: " + purchaseAmount);
// console.log("Discount: " + ecommerceDiscount);
// console.log("Final Price: " + ecommercefinalPricefinalPrice);

// alert(
//     "Original Price: " + purchaseAmount +
//     "\nDiscount: " + ecommerceDiscount +
//     "\nFinal Price: " + ecommercefinalPricefinalPrice
// );

// // Attendance Report

// for (let day = 1; day <= 30; day++) {
//     console.log("Day" + day + "Present");
// }

// // Even Number Generator

// for (let number = 2; number <= 100; number++) {
//     if (number % 2 === 0) {
//         console.log(number);
//     }
// }

// // Mobile Number Validation 

// let mobileNumber = prompt("Enter your mobile number");

// if (
//     mobileNumber.length === 10 && 
//     (
//         mobileNumber.startsWith("6")||
//         mobileNumber.startsWith("7") ||
//         mobileNumber.startsWith("8") ||
//         mobileNumber.startsWith("9")
//     )
// ) {
//     console.log("Valid Mobile Number");
// } else {
//     console.log("Invalid Mobile Number");
// }

// // Shopping cart

// let shoppingCart = [
//     "Milk",
//     "Bread",
//     "Egg",
//     "Rice",
//     "Oil"
// ];

// console.log("Frist Item: " + shoppingCart[0]);
// console.log("Last Item: "+ shoppingCart[shoppingCart.length -1]);
// console.log("Total Items: "+ shoppingCart.length);

// // Employee Database

// let newemployee = {
//     name: prompt("Enter Employee name:"),
//     Salary: Number(prompt("Enter Salary")),
//     department: prompt("Enter the Department:"),
//     experience: Number(prompt("Enter Experience (Years)"))
// };

// // Print the Employee Details
// console.log("Employee Name:" + newemployee.name );
// console.log("Department:" + newemployee.department);
// console.log("Experience:" + newemployee + "Years");


// // Company ID Generator

// let empName = "Sathishkumar";
// let empId = "1010";
// let empDepartment = "Devlopment";

// console.log("Welcome" + empName);
// console.log("Your Employee ID is" + empId);
// console.log("Department" + empDepartment)

// // User Registration 

// // Get User Details
// let candidateName = prompt ("Enter your Name");
// let candidateAge = prompt ("Enter your age");

// // Ask Users to accept terms
// let acceptTerms = confirm("Do you accept the terms and conditions?");

// // Check if user accepted
// if (acceptTerms) {
//     alert("Registered Successfully");

//     console.log("===== Registration Details ======");
//     console.log("Name: " + candidateName);
//     console.log("Age: " + candidateAge);
// } else {
//     alert ("Registration Cencelled");
// }

// // Salary Increment Calculator

// let xyzSalary = 35000;
// let incrementPercentage = 15;

// // Calculate increment amount
// let incrementAmount = (xyzSalary * incrementPercentage) / 100;

// // Calculate new salary 
// let newSalary = xyzSalary + incrementAmount;

// // Display the result
// console.log("Old Salary:" + xyzSalary);
// console.log("Increment Amount:" + incrementAmount);
// console.log("New Salary: "+ newSalary);

// // Restaurant Bill Generator

// // Item Prices
// let mangoJuice = 150;
// let appleJuice = 300;
// let watermelonJuice = 80;

// // Calculate subtotal
// let subtotal = mangoJuice + appleJuice + watermelonJuice;

// // Calculate GST (18%)
// let restaurantGst = (subtotal * 18) / 100;

// // Calculate Grand Total
// let restaurantgrandTotal = subtotal + restaurantGst

// // Display the Bill
// console.log("===== Restaurant Bill =====");
// console.log("Mango Juice Price: " + mangoJuice);
// console.log("Apple Juice Price:" + appleJuice);
// console.log("Watermelon Juice Price: " + watermelonJuice);
// console.log("----------------------------------------");
// console.log("Subtotal    : " + subtotal);
// console.log("GST         : " + restaurantGst);
// console.log("Grand Total : " + restaurantgrandTotal);

// // Company Attendance Dashboard 

// let employees = [
//     {
//         name:"Rahul",
//         status:"Present"
//     },
//     {
//         name:"Arun",
//         status:"Absent"
//     },
//     {
//         name:"Kamal",
//         status:"Present"
//     },
//     {
//         name:"Priya",
//         status:"Present"
//     },
//     {
//         name:"Divya",
//         status:"Absent"
//     }
// ];

// let presentCount = 0;
// let absentCount = 0;

// console.log("===== Company Attendance Dashboard =====");

// console.log("Present Employees:");
// for (let i = 0; i < employees.length; i++) {
//     if (employees[i].status ==="Present"){
//         console.log(employees[i].name);
//         presentCount++;
//     }
    
// }

// console.log("--------------------------");

// console.log("Absent Employees");
// for (let i = 0; i < employees.length; i++) {
//     if (employees[i].status === "Absent") {
//         console.log (employees[i].name);
//         absentCount++;
//     }
// }

// console.log("----------------------------");
// console.log("Total Present: " + presentCount);
// console.log("Total Absent: " + absentCount);

// Task - 4 (Functions, Scope, Hoisting, Generator, Callback, Higher Order Function, Currying, Return, etc.)

// // Employee Data

// let employees = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: 30000
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // Assume the first employee has the highest salary
// let highestSalaryEmployee = employees [0];

// // Loop through the array
// for (let i = 1; i < employees.length; i++) {
//     if (employees[i].Salary > highestSalaryEmployee.Salary) {
//         highestSalaryEmployee = employees[i];
//     }
// }

// // Print the result
// console.log("Highest Salary :", highestSalaryEmployee.Salary);
// console.log("Employee Name :", highestSalaryEmployee.name)

// // Employee Data

// let employees2 = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: 30000
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // ID to search
// let searchID = 105;

// // Variable to check if employee is found
// let employeeFound = false;

// // Loop through the array
// for (let i = 0; i < employees2.length; i++) {
//     if (employees2[i].id === searchID) {
//         console.log("Employee Found");
//         console.log("Name :", employees2[i].name);
//         console.log("Salary :", employees2[i].Salary);
//         employeeFound = true;
//         break;
        
//     }
// }

// // If Employee is not found
// if (employeeFound === false) {
//     console.log("Employee Not Found");
// }

// // Employee Data

// let employees3 = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: "30000"
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // Bonus Amount
// let bonus = 5000

// // Calculate salary after bonus
// for (let i = 0; i < employees3.length; i++) {
//     let totalSalary = Number(employees3[i].Salary) + bonus;

//     console.log(employees3 [i].name + " : " + totalSalary);
// }

// // Employees data

// let employee4 = [
//     {
//         name: "Sathish",
//         experience: 2
//     },
//     {
//         name: "Saravanan",
//         experience: 5
//     },
//     {
//         name: "Karthick",
//         experience: 7
//     }
// ];

// // Check the employee experience
// for (let i = 0; i < employee4.length; i++) {
//     if (employee4[i]. experience >= 5) {
//         console.log(employee4[i].name + " - Senior Employee");
//     } else {
//         console.log(employee4[i].name + " - Junior Employee");
//     }
// }

// // Employees data

// let employee5 = [
//     {
//         name: "Sathish",
//         experience: 2
//     },
//     {
//         name: "Saravanan",
//         experience: 5
//     },
//     {
//         name: "Karthick",
//         experience: 7
//     }
// ];

// // Display only employee name
// for (let i = 0; i < employee5.length; i++ ){
//     console.log(employee5[i].name);
// }

// // Employee Data

// let employees6 = [
//     {
//         name: "Sathish",
//         id: 101
//     },

//     {
//         name: "Saravanan",
//         id: 102,
        
//     },
//     {
//         name: "Karthick",
//         id: 103,
        

//     }
// ];

// // Display only employee IDs
// for (let i =0; i < employees6.length; i++) {
//     console.log(employees6[i].id);
// }

// let employees7 = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: 30000
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // Variable to store total salary
// let totalSalary = 0;

// // Calculate total salary
// for (let i = 0; i < employees7.length; i++) {
//     totalSalary = totalSalary + employees7[i].Salary;
// }

// // Print the result
// console.log("Total Salary :", totalSalary);

// // Employee Data

// let employees8 = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: 30000
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // Display employee earning more then 40000
// for (let i = 0; i < employees8.length; i++) {
//     if (employees8 [i].Salary > 40000) {
//         console.log(employees8 [i].name);
//     }
// }


// // Employee Data

// let employees9 = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: 30000
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // Increase amount 

// let Increase = 5000;

// // Increase the salary and Display

// for (let i = 0; i < employees9.length; i++) {
//     employees9[i].Salary = employees9[i].Salary + Increase;

//     console.log(employees9[i].name + " : " + employees9[i].Salary);
// }


// // Employee Data

// let employees1 = [
//     {
//         name: "Sathish",
//         id: 101,
//         Salary: 30000
//     },

//     {
//         name: "Saravanan",
//         id: 102,
//         Salary: 60000
//     },
//     {
//         name: "Karthick",
//         id: 103,
//         Salary: 45000

//     }
// ];

// // Print Employee Report

// for (let i = 0; i < employees1.length; i++) {
//     console.log(`
//         Employee Name : ${employees1[i].name}
//         Employee ID   : ${employees1[i].id}
//         Salary        : ${employees1[i].Salary}
//         `);
// }

// // Company Welcome Function

// function companyWelcome() {
//     console.log("Welcome to Stackly IT");
// }

// // Call the function
// companyWelcome();

// // Employee Details Function

// function employeeDetails(name,department,salary) {
//     console.log("Employee Name :", name);
//     console.log("Department :", department);
//     console.log("Salary :", salary);
// }

// // Function call
// employeeDetails("Sathish", "Developer", 30000);

// // Calculate Bounus Function

// function calculateBonus(salary,bonus){
//     let totalSalary = salary + bonus;
//     console.log(`Total Salary : ${totalSalary}`);
// }

// // Function Call
// calculateBonus(30000, 5000);

// // Function to check pass or Faill

// function checkResult (marks) {
//     if (marks >= 35) {
//         console.log("Pass");
//     } else{
//         console.log("Fail");
//     }
// }

// // Function Call
// checkResult(50);

// // Function to return employee name

// function getEmployeeName() {
//     return "Sathish";
// }

// // Store the returned value in amother variable
// let employeeName = getEmployeeName();

// // Print the value
// console.log (employeeName);

// // Function to return product price

// function getProductPrice() {
//     return 25000;
// }

// // Store the returned value 
// let price = getProductPrice();

// // GST Amount
// let productGst = 4500;

// // Calculate the total Price
// let totalPrice = price + productGst;

// // Print the result
// console.log("Product Price :", price);
// console.log("GST :" , productGst);
// console.log("Total Price :", totalPrice);


// // Scope 

// function demo() {

//     if (true) {
//         var a = 10;
//         let b = 20;
//         const c = 30;

//     }
// console.log(a); 
// //console.log(b); 
// //console.log(c); 
// }

// demo();

// // Hoisting 

// //  Hoisting with var
// console.log(a);

// var a = 100;

// // Hoisting with let
// //console.log (b);

// //let b = 200;

// // Named Function

// function greet() {
//     console.log("Good Morning");
// }

// // Function Call
// greet();


// // Anonymous Function

// let Welcome = function () {
//     console.log("Welcome Employee");

// };

// // Function Call
// Welcome();

// // Arrow Function

// let training = () => {
//     console.log("Javascript Training");
// }

// // Function call
// training();

// // Return Function

// function getCompanyName () {
//     return "Stackly"
// }

// // Store the returned value
// let Company = getCompanyName();

// // Print the result
// console.log("Welcome " + Company);

// // Higher Order Function

// // Function
// function loginSuccess(Callback) {
//     console.log("Login Successfull");
//     Callback();
// }

// // Function 2
// function dashboard() {
//     console.log("Dashboard Loaded");
// }

// // Call function 2 through function 1
// loginSuccess (dashboard);

// // Callback Function

// // Function 1
// function orderRecevied(Callback){
//     console.log("Order Received");
//     Callback();
// }

// // Function 2
// function preparingFood(Callback) {
//     console.log("Preparing Food");
//     Callback();
// }

// // Function 3
// function delivered () {
//     console.log("Delivered");
// }

// // Callback style
// orderRecevied(function () {
//     preparingFood(function (){
//         delivered();
//     });
// });


// // Generator Function

// // Generator Function
// function* couponGenerator () {
//     yield "10% Discount";
//     yield "20% Discount";
//     yield "30% Discount";
//     yield "Better Luck Next Time";
// }

// // Create Generator Object
// let coupons = couponGenerator();

// // Get Coupons
// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);

// // Generator Function

// function* fruits () {
//     yield "Apple";
//     yield "Orange";
//     yield "Banana";
// }

// // Create Generator Object
// let fruit = fruits();

// // Print each value useing next()
// console.log(fruit.next().value);
// console.log(fruit.next().value);
// console.log(fruit.next().value);

// // Currying Function

// function discount(price) {
//     return function (discountPercentage) {
//         let finalPrice = price - (price * discountPercentage / 100);
//         console.log("Final Price :", finalPrice);
//     }
// }

// // Function Call
// discount(1000)(10);

// // Currying Function

// function salary(basicSalary) {
//     return function (bonus) {
//         return function (allowance) {
//             let totalSalary = basicSalary + bonus + allowance
//             console.log("Total Salary :", totalSalary);
//         };
//     };
// }

// // Function Call
// salary(30000)(5000)(2000);


// // Real-Time Login System

// // Enter Username

// function enterUsername () {
//     console.log("Enter Username");
//     verifyPassword();
// }

// // Verify Password

// function verifyPassword() {
//     console.log("Verify Password");
//     loginSuccessful();
// }

// // Login Successful

// function loginSuccessful () {
//     console.log("Login Successfull");
//     loadDashboard();
// }

// // Load Dashboard

// function loadDashboard() {
//     console.log("Load Dashboard");
// }

// // Start the Login Process
// enterUsername();

// Employee Login (Scope)

// function employeeLogin() {

//     if (true) {

//         // Var is function - scoped
//         var companyName = "Stackly IT";

//         // let is block - scoped
//         let employeeId = 101;

//         // const is block - scoped
//         const password = "stack123";

//         console.log("Inside Block");
//         console.log("Company Name :", companyName);
//         console.log("Employee ID :", employeeId);
//         console.log("Password :", password);
//     }

//     console.log("\nOutside Block");
//     console.log("Company Name :", companyName);

//     // These will throw an error because they are block - scoped

//     try {
//         console.log("Employee ID :", employeeId);
//     } catch (error) {
//         console.log("Employee ID : Error -", error.message);
//     }
//     try {
//         console.log("Password :", password);
//     } catch (error) {
//         console.log("Password : Error -", error.message);
//     }
// }

// employeeLogin();

// // ATM Machine (Hoisting)

// // Useing Var

// console.log("Useing var");
// console.log("Account Balance :", accountBalance);

// var accountBalance = 5000;

// console.log("Account Balance after declaration :", accountBalance);
// console.log("---------------------------------------");

// // Useing let

// console.log("Useing let :");

// try {
//     console.log("Account Balance :", atmBalance);
// } catch (error) {
//     console.log("Error:", error.message);
// }

// let atmBalance = 10000

// console.log("Account Balance after declaration:", atmBalance);
// console.log("-------------------------------------");

// // Useing const

// console.log("Useing const:");

// try {
//     console.log("Account Balance:", bankBalance);
// } catch (error) {
//     console.log("Error:", error.message);
// }

// const bankBalance = 15000;

// console.log("Account Balance after declaration :", bankBalance);

// // Food Delivery App (Named Function)

// // Named Function

// function orderFood (foodName) {
//     console.log("Order Placed :", foodName);
// }

// // Function Call

// orderFood("Chicken Biriyani");

// // Whatsapp Status (Anonymous Function)

// // Anonymous Function Stored in variable

// let updateStatus = function (status) {
//     console.log("Status Updated :", status);
// };

// // Function Call
// updateStatus("Busy in Meeting");

// // Weather App (Arrow Function)

// // Arrow Function

// const weatherReport = (city,temperature) => {
//     console.log(`${city} Temperature is ${temperature} °C`);
// };

// // Function Call
// weatherReport("Chennai", 36);

// // Function Offer (IIFE)

// (function() {
//     console.log("Today's Offer");
//     console.log("Flat 60% Discount");

// }) ();

// // Online Payment (Higher order + Call back)

// // Call back Function

// function paymentSuccess() {
//     console.log("Payment Successfull");
// }

// // Higher - Order Function

// function makePayment(Callback) {
//     console.log("Payment Processing...");
//     Callback();
// }

// // Function call

// makePayment(paymentSuccess);

// // Youtube Playlist (Generator Function);

// // Generator function

// function* youtubePlaylist () {
//     yield "Video 1";
//     yield "Video 2";
//     yield "Video 3";
//     yield "Video 4";
//     return "Playlist Completed";
// }

// // Create Generator object
// let Playlist = youtubePlaylist ();

// // Display Videos

// console.log(Playlist.next().value);
// console.log(Playlist.next().value);
// console.log(Playlist.next().value);
// console.log(Playlist.next().value);
// console.log(Playlist.next().value);

// // Student Result (Return)

// // Function to calculate total marks

// function calculateTotal () {
//     let totalMarks = 485;
//     return totalMarks;
// }

// // Store the returned value in a variable 
// let result = calculateTotal();

// // Print the result

// console.log("Total Marks :", result);

// // Shopping Cart (Return)

// // Function to calculate total amount
// function cartTotal(price1, price2, price3) {
//     return price1 + price2 + price3
// }

// // Store the returned value 
// let totalAmount = cartTotal (500,1200,800);

// // Print the result 
// console.log("Total Amount :", totalAmount);

// // Salary Calculator (Uncurrying)

// // Function

// function salary(basic, hra, bonus) {
//     let totalSalary = basic + hra + bonus;
//     console.log ("Total Salary :", totalSalary);
// }

// // Function Call
// salary(50000,5000,3000);

// // Food Bill (Currying)

// // Curried Function

// function foodBill(food) {
//     return function (drinks) {
//         return function (dessert){
//             return food + drinks + dessert;
//         };
//     };
// }

// // Function Call

// let totalBill = foodBill(200)(100)(80);

// // Print the Result

// console.log(totalBill);

// // E - Commerece Coupon Generator

// // Generator Function

// function* couponGenerator2 () {
//     yield "WELCOME10" ;
//     yield "SAVE20" ;
//     yield "SUPER30" ;
//     yield "MEGA50" ;
//     return "NO MORE Coupons" ;
// }

// // Create Generator Object

// let coupons = couponGenerator2();

// // Display Coupons

// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);

// // Bank Transaction (Higher Order + Callback)

// // Callback Function

// function transactionSuccessful () {
//     console.log("Transaction Successful");
// }

// // Higher - Order Function

// function withdraw(Callback) {
//     console.log("Processing...");
//     Callback();
// }

// // Function Call

// withdraw(transactionSuccessful);

// // Employee Profile (Scope)

// function employeeProfile () {
//     if (true) {

//         // Var is function - scoped
//         var company = "Stackly";

//         // let is block scoped
//         let designation = "MERN Developer";

//         // Const is block-scoped
//         const salary = 50000;
//     }


// // Accessible outside the if block

// console.log("Company :", company);

// // Not Accessible outside the if block

// try {
//     console.log("Designation :", designation);

// } catch (error) {
//     console.log("Designation : Error -", error.message);
// }

// try {
//     console.log("Employee Salary :", employeesalary);
// } catch (error) {
//     console.log("Employee Salary : Error -", error.message);
// }

// }

// // Function call

// employeeProfile();


// // Employee Bound (Spread Operator)

// let employee = {
//     name : "Sathish",
//     salary : 35000
// };

// //Create a new object using the spread operator

// let updatedEmployee = {
//     ...employee,
//     bouns: 5000, 
//     department: "Devloper"
// };

// // Print the new Object

// console.log(updatedEmployee);

// // Shppong Cart (Rest Operator)

// function calculateBill(...Prices) {
//     let total = 0;

//     for (let price of Prices) {
//         total += price
//     }

//     console.log("Item :", Prices.length);
//     console.log("Total :", total);
// }

// // Function call
// calculateBill(10,20,30,40);

// // Student Details (Object Destructuring)

// let student = {
//     name: "Rahul",
//     age: 22,
//     Course: "MERN",
//     city: "Chennai"
// };

// // Object Destructuring 

// let { name, age, Course, city } = student;

// //Print the value 

// console.log(name);
// console.log(age);
// console.log(Course);
// console.log(city);


// // Online food order 

// let foods = [
//     "Pizza",
//     "Burger",
//     "Fries",
// ];

// // Add items using push()

// foods.push("Coke");
// foods.push("Ice Cream");

// // Remove "Fries"

// foods.splice(2,1)/

// // Print the final array

// console.log(foods);

// // Bank Transaction 

// let transactions = [1000, 2000, 3000, 4000];

// // Remove frist transaction

// transactions.shift();

// // Add 500 at the beginning 

// transactions.unshift(500);

// // Print the final array

// console.log("Fianl Transaction:", transactions);

// // Company Departments

// let dep1 = ["HR", "Sales"];
// let dep2 = ["Developer", "Testing"];

// // Merge Using concat()

// let allDepartment = dep1.concat(dep2);

// // Print merged array

// console.log("Merged Departments", allDepartment);

// // Product Search

// let products = [
//     "Laptop",
//     "Mouse",
//     "Keyboard",
//     "Monitor",
// ];

// //  Check Whether "Keyboard" Exists

// if (products.includes("Keyboard")){
//     console.log("Available");

// } else {
//     console.log("Not Available")
// }


// // User Login (Callback Function)

// // Dashboard Function

// function dashboard() {
//     console.log("Dashboard Opened");
// }

// // Login function with callback

// function login(callback) {
//     console.log("Login Success");
//     callback();
// }

// // Funtion call

// login(dashboard);


// // Coupon Generator (Generator Function)

// function* couponGenerator() {
//     yield "WELCOME10";
//     yield "SAVE20";
//     yield "MEGA50";
//     yield "FREE100"

// }

// // Create Generator object

// let coupons = couponGenerator();

// // Print the each coupon using next()

// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);
// console.log(coupons.next().value);

// // Course Registration (Currying)

// function course(coursename) {
//     return function(batch){
//         return function(room){
//             console.log("Course :", coursename);
//             console.log("Batch :", batch);
//             console.log("Room :", room);
//         };
//     };
// }

// // Function Call

// course("JavaScript")("Morning")("Batch-36");


// // Movies Collection

// let movies = [
//     "Leo",
//     "Goat",
//     "Dragon",
//     "Retro",
//     "Coolie"
// ];

// // Use slice () to get the Dragon and Retro

// let selctedMovies = movies.slice(2,4);

// //Print the result

// console.log (selctedMovies);

// // Employee IDs

// let ids = [101, 102, 103, 104, 105];

// // Replace 103 and 104 with 501 and 502 using splice()

// ids.splice(2, 2, 501, 502);

// // Print the Updated array

// console.log(ids);

// //Sort Product Prices

// let price = [
//     5000,
//     250,
//     700,
//     12000,
//     50
// ];

// // sort in ascending order

// price.sort((a,b) => a - b );

// // Print sorted array

// console.log(price);


// // Nested Categories

// let data = [
//     "Electronices",
//     [
//         "Mobiles",
//         [
//             "Samsung",
//             "Apple"
//         ]
//     ]
// ];

// // Destructuring 

// let [category, [subCategory,[brand1, brand2]]] = data;

// // Print Value

// console.log(category);
// console.log(subCategory);
// console.log(brand1);
// console.log(brand2);


// // Company Team

// let developer = [
//     "John",
//     "David"
// ];

// let designers = [
//     "Ram",
//     "Kiran"
// ];

// // Merge both arrays using the spread operator

// let team = [...developer, ...designers];

// // Print the merged array
// console.log (team);


// // Retrun Function

// function calculateSalary(salary, bonus) {
//     return salary + bonus;
// }

// // Store the returned value in another variable

// let totalSalary = calculateSalary(30000, 5000);

// // Print the result

// console.log("Total Salary :", totalSalary);

// // Scope Checking

// if (true) {
//     var company = "Stackly";
//     let designation = "MERN Developer";
//     const salary = 50000;
// }

// // Accessiable outside the block

// console.log ("Company :", company);

// // Error: Designation is block scoped 

// try {
//     console.log ("Desination:", designation);
// } catch (error) {
//     console.log ("Designation Error :", error.message);
    
// }

// // Error : Salary is block scoped

// try {
//     console.log ("Salary :", salary);
// } catch (error) {
//     console.log ("Salary Error :", error.message);
// }


// // Customer Orders

// let orders = [
//     "Pizza",
//     "Burger",
//     "Pizza",
//     "Sandwich",
//     "Pizza"
// ];

// // Find First and last index of Pizza

// let firstIndex = orders.indexOf("Pizza");
// let lastIndex = orders.lastIndexOf("Pizza");

// // Print the results

// console.log("First index of Pizza:", firstIndex);
// console.log("Last index of Pizza :", lastIndex);


// // Flatten Product Categories

// let items = [
//     1,
//     2,
//     [
//         3,
//         4,
//         [
//             5,
//             6
//         ]
//     ]
// ];

// // Flatten the array using flat()

// let flattenedItems = items.flat(2);

// // Print the flattened array

// console.log(flattenedItems);


// // Mini Shopping Cart Challenge

// let cart = ["Mouse", "Keyborad"];

// // Add "Moniter" using push()

// cart.push("Monitor");

// // Add "Laptop" at the begining

// cart.unshift("Laptop");

// // Remove "Keyboard" useing splice 

// let index = cart.indexOf("Keyboard");
// if (index !== -1) {
//     cart.splice(index,1);
    
// }

// // Check whether "Mouse" exists

// if (cart.includes ("Mouse")) {
//     console.log ("Mouse does not exist in the cart.");
// }

// // Accessories array

// let accessories = ["Webcam", "Speaker"];

// // Merge Useing the spread operator

// let finalcart = [...cart, ...accessories];

// // Print the completed cart

// console.log("Completed Cart :", finalcart);


// // Employee Salary Dashboard

// let employees = [
//     { id:1, name:"Rahul", salary:45000 },
//     { id:2, name:"Arun", salary:55000 },
//     { id:3, name:"Kamal", salary:120000 },
//     { id:4, name:"Priya", salary:60000 },
//     { id:5, name:"Divya", salary:35000 }
// ];

// //1. Display all employee names useing map()

// let employeeNames = employees.map(employee => employee.name);

// console.log ("====== Employee Names ======");
// console.log (employeeNames);

// // 2. Show employee with salary greater than 50000 useing filter()

// let highSalaryEmployees = employees.filter(employee => employee.salary > 50000);

// console.log ("\n====== Employees with Salary > 50000 ======");
// highSalaryEmployees.forEach(employee => {
//     console.log(employee.name + " - " + employee.salary);
// });

// // 3.Find the first employee whose salary is above 1,00,000 using find()

// let firstHighSalaryEmployee = employees.find(
//     employee => employee.salary > 100000
// );

// console.log("\n====== First Employee with Salary > Rs.1,00,000 ======");
// console.log(firstHighSalaryEmployee);

// // 4. Calculate the total salary of all employees using reduce()

// let totalsalaryExpense = employees.reduce ((total,employee) => {
//     return total + employee.salary;
// },0);

// console.log("\n ===== Total Salary Expense =====");
// console.log("Rs." + totalsalaryExpense);

// // E-Commerce Cart Management

// // Products Array
// let electronics = ["Laptop", "Mouse", "Keyboard"];

// let accessories = ["Webcam", "Speaker"];

// // 1.Merge two Product arrays using the spread operator

// let cart = [...electronics, ...accessories];

// console.log("===== Merged Cart ======");
// console.log(cart);

// // 2. Add a new product while keeping the original array unchanged

// let updatedCart = [...cart, "Monitor"];

// console.log("\n===== Original Cart ======");
// console.log(cart);
// console.log("\n===== Updated Cart ======");
// console.log(updatedCart);   

// // 3. Function useing the rest operator
// function checkout(...products) {
//     console.log("===== Checkout ======");
//     console.log("Products:", products);
//     console.log("Total Number of Products:", products.length);
// }

// // Function Call
// checkout(...updatedCart);

// // Student Report Card

// let student = {
//     name: "Rahul",
//     department: "Computer Science",
//     marks: [85, 90, 88]
// };

// // 1. Object Destructuring
// let { name, department, marks } = student;

// // 2. Array Destructuring
// let [Subject1, Subject2, Subject3] = marks;

// // Calculate Total and Average
// let totalMarks = Subject1 + Subject2 + Subject3;
// let averageMarks = totalMarks / 3;

// // Print Output
// console.log("===== Student Report Card ======");
// console.log("Student Name:", name);
// console.log("Department:", department);
// console.log("Subject 1 marks:", Subject1);
// console.log("Subject 2 marks:", Subject2);
// console.log("Subject 3 marks:", Subject3);
// console.log("Total Marks:", totalMarks);
// console.log("Average Marks:", averageMarks);

// // Product Search system

// // User Search input (With extra spaces)
// let searchText = "   Laptop   ";

// // Product name
// let product = "Gaming Laptop";

// // 1. Remove extra spaces using trim()
// let cleanSearch = searchText.trim();

// // 2. Covert search text to lower case
// cleanSearch = cleanSearch.toLowerCase();

// // Convert product name to lower case
// let productName = product.toLowerCase();

// console.log("Search Text:", cleanSearch);
// console.log("Product Name:", productName);

// // 3. Check whether the product contains the search keyboard
// if (productName.includes(cleanSearch)) {
//     console.log("Product Found");


// // 4. Highlight the searched word useing replace()
// let highlightedProduct = product.replace(
//     /Laptop/i,
//     "[Laptop]"
// );

// console.log("Highlighted Product:", highlightedProduct);
// } else {
//     console.log("Product Not Found");
// }

// // Movie Collection Management

// let movies = ["Leo", "Jailer", "Vikram", "Master"];

// // Movie Ratings 
// let ratings = [4.5, 4.8, 4.2, 4.7];

// // 1. Add Movie Using Push()
// movies.push("Beast", "Don");

// console.log("===== After push() ======");
// console.log(movies);

// //2. Remove the last movie using pop()
// let removedLastMovie = movies.pop();

// console.log("\n===== After pop() ======");
// console.log("Removed Last Movie:", removedLastMovie);
// console.log(movies);

// // 3. Remove the first movie using shift()
// let removedFirstMovie = movies.shift();

// console.log("\n===== After shift() ======");
// console.log("Removed First Movie:", removedFirstMovie);
// console.log(movies);    

// // 4. Add a featured movie at the beginning using unshift()
// movies.unshift("Avatar");

// console.log("\n===== After unshift() ======");
// console.log(movies);

// // 5. Replace one movie using splice()
// movies.splice(2,1, "RRR");

// console.log("\n===== After splice() ======");
// console.log(movies);

// // 6. Sort movie ratings  in descending order
// ratings.sort((a,b) => b - a);

// console.log("\n===== Ratings in Descending Order ======");
// console.log(ratings);

// // 7. Check whether a movie exists using includes()

// let searchMovie = "Master";

// if (movies.includes(searchMovie)) {
//     console.log("\nMovie Found:", searchMovie);
// }   else {
//     console.log("\nMovie Not Found:", searchMovie);
// }   


// Employee Age Calculator

// // Employee Date of Birth (Year, Month - 1, Day)
// let dob = new Date (2002, 6, 10); // July 10, 2002

// // Current Date
// let currentDate = new Date();

// // Get yours
// let birthYear = dob.getFullYear();
// let currentYear = currentDate.getFullYear();

// // Calculate age
// let age = currentYear - birthYear;

// // Display result
// console.log("Employee Age:", age);


// // Online Appointment Scheduler

// // Create today's date
// let appointment = new Date();

// // Reschedule the appointment 
// appointment.setFullYear(2027); // Year
// appointment.setMonth(11); 
// appointment.setDate(15);
// appointment.setHours(10);
// appointment.setMinutes(30);

// // Display the Updated Appointment
// console.log("Updated Appointment:", appointment);


// // Multi- Country Meeting time

// // Current Date and time
// let meetingDate = new Date();

// // India Time
// let indiaTime = meetingDate.toLocaleDateString("en-IN" ,{
//     timeZone: "Asia/Kolkata"
// });

// // New York Time
// let newYorkTime = meetingDate.toLocaleString("en-US", {
//     timeZone: "America/New_York"
// });

// // Tokyo Time
// let tokyoTime = meetingDate.toLocaleString("en-JP",{
//     timeZone:"Asia/Tokyo"
// });

// // Display the results
// console.log("India Time:", indiaTime);
// console.log("New York Time:", newYorkTime);
// console.log("Tokyo Time:", tokyoTime);


// // Product Warranty Expiry

// // Get today's date
// let purchaseDate = new Date();

// // Create a copy of the purchase date
// let warrantyExpiryDate = new Date(purchaseDate);

// // Add 2 years to the warranty expiry date
// warrantyExpiryDate.setFullYear(warrantyExpiryDate.getFullYear() + 2);

// // Display the results
// console.log("Purchase Date:", purchaseDate.toDateString());
// console.log("Warranty Expiry Date:", warrantyExpiryDate.toDateString());


// // Digital Clock

// function showTime() {
//     let currentTime = new Date();

//     console.log(currentTime.toLocaleDateString());

// }

// // Display time immediately
// showTime();

// // Update every second
// setInterval(showTime, 1000);


// Product Array
let electronicProducts = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 700 },
    { name: "Keyboard", price: 2500 },
    { name: "Monitor", price: 12000 },
    { name: "Headphones", price: 8000 }
];

// Function to display products
function displayProducts(productsArray) {

    let output = "";
    if (productsArray.length === 0) {
        output = "<h2>No products found</h2>";
    } else {
        productsArray.forEach(function(product) {
            output += `
                <div class="product">
                    <h3>${product.name}</h3>
                    <p>Price: $${product.price.toLocaleString()}</p>
                </div>
            `;
        });
    }
    document.getElementById("productList").innerHTML = output;
}

// Search Function
function searchProducts() {

    let searchText = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    let filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchText);
    });

    displayProducts(filteredProducts);
}

// Initial display of all products
displayProducts(electronicProducts);

// Product Array 
let products = [
    {
        Id: 1,
        title: "Men's T-Shirt",
        category: "Men's Clothing",
        price:999
    },
    {
        Id: 2,
        title: "Women's Dress",
        category: "Women's Clothing",
        price:1999
    },
    {
        Id: 3,
        title: "Gold Nacklace",
        category: "Jewelery",
        price:15000
    },
    {
        Id: 4,
        title: "Laptop",
        category: "Electronics",
        price:55000
    },
    {
        Id: 5,
        title: "Men's Jeans",
        category: "Men's Clothing",
        price: 1800
    },
    {
        Id: 6,
        title: "Women's Handbeg",
        category: "Women's Clothing",
        price: 2500,
    },
    {
        Id: 7,
        title: "Smartphone",
        category: "Electronics",
        price: 30000
    },
    {
        Id: 8,
        title: "Diamond Ring",
        category: "Jewelery",
        price: 45000
    }
];

// Function to Display products
function displayProducts(productArray) {
    let output = "";
    
    productArray.forEach(function(product){
        output += `
        <div>
            <h3>${product.title}</h3>
            <p>Category: ${product.category}</p>
            <p>price: Rs.${product.price}</p>
            <hr>
        </div>
         `;
        });
        document.getElementById("productList").innerHTML = output;
    }

    // Display all products when page loads
    displayProducts(products);

    // Select all buttons
    let buttons = document.querySelectorAll(".filter-btn");
    

    // Add click event to each button
    buttons.forEach(function(button){
        button.addEventListener("click", function(){
            let category = button.dataset.category;
            console.log(category);

            if (category ==="All"){
                displayProducts(products);
            } else {
                let filteredProducts = products.filter(function(product){
                    return product.category === category;
                });
                console.log(filteredProducts);
                displayProducts(filteredProducts);
            }
        });
    });


// // Product Array

// let products1 =[
//     {
//         id: 1,
//         title: "Laptop",
//         price: 55000
//     },
//     {
//         id: 2,
//         title: "Mouse",
//         price: 700
//     },
//     {
//         id: 3,
//         title: "Keyboard",
//         price: 1200
//     },
//     {
//         id: 4,
//         title: "Monitor",
//         price: 15000
//     },
//     {
//         id: 5,
//         title: "Headphone",
//         price: 2500
//     }
// ];

// // Function to Display Products
// function displayproducts(productArray) {
//     let output = "";
//     productArray.forEach(function(product){

//         output += ` 
//         <div class="Product">
//         <h3>${product.price.title}</h3>
//         <p>Price : Rs.${product.price}</p>
//         </div>
//         `;
//     });
//     document.getElementById("ProductList").innerHTML = output;

// }

// // Display all products initially 
// displayProducts(products);

// // Low to high button 
// let lowButton = document.getElementById("lowToHigh");

// lowButton.addEventListener("click", function(){

//     let sortedProducts = [...products];

//     sortedProducts.sort(function(a,b){
//         return a.price - b.price;
//     });

//     displayProducts(sortedProducts);
// });

// // High to low Button

// let highButton = document.getElementById("highToLow");

// highButton.addEventListener("click", function() {

//     let sortedProducts = [...products];

//     sortedProducts.sort(function(a,b){
//         return b.price - a.price
//     });

//     displayProducts(sortedProducts);
// });

// Product Array

// let popupProducts = [

// {
// id:1,
// title:"Laptop",
// price:55000,
// rating:4.8,
// category:"Electronics",
// description:"High performance laptop for office and gaming.",
// image:"https://picsum.photos/250?random=1"
// },

// {
// id:2,
// title:"Gold Necklace",
// price:15000,
// rating:4.5,
// category:"Jewelery",
// description:"Beautiful gold necklace with premium quality.",
// image:"https://picsum.photos/250?random=2"
// },

// {
// id:3,
// title:"Men T-Shirt",
// price:999,
// rating:4.2,
// category:"Men Clothing",
// description:"Comfortable cotton t-shirt.",
// image:"https://picsum.photos/250?random=3"
// }

// ];

// // Display Products

// let output = "";

// popupProducts.forEach(function(product){

// output += `
// <div class="product" data-id="${product.id}">
//     <img src="${product.image}" alt="${product.title}">
//     <h3>${product.title}</h3>
//     <p>₹${product.price}</p>
// </div>
// `;

// });

// document.getElementById("productList").innerHTML = output;


// // Event Delegation

// document.getElementById("productList").addEventListener("click", function(e){

// let card = e.target.closest(".product");

// if(!card){
//     return;
// }

// let id = card.dataset.id;

// let product = popupProducts.find(function(item){
//     return item.id == id;
// });

// document.getElementById("modalImage").src = product.image;
// document.getElementById("modalTitle").innerHTML = product.title;
// document.getElementById("modalDescription").innerHTML = product.description;
// document.getElementById("modalPrice").innerHTML = "Price : ₹" + product.price;
// document.getElementById("modalRating").innerHTML = "Rating : " + product.rating;
// document.getElementById("modalCategory").innerHTML = "Category : " + product.category;

// document.getElementById("modal").style.display = "block";

// });


// // Close Modal

// document.getElementById("closeBtn").addEventListener("click", function(){

// document.getElementById("modal").style.display = "none";

// });


// // Close when clicking outside the modal

// window.addEventListener("click", function(e){

// if(e.target == document.getElementById("modal")){
//     document.getElementById("modal").style.display = "none";
// }

// });

// Product Array

let shoppingProducts = [
    {
        Id: 1,
        title: "Laptop",
        price: 55000
    },
    {
        Id: 2,
        title: "Mouse",
        price: 700
    },
    {
        Id: 3,
        title: "Keyboard",
        price: 1200
    },
    {
        Id: 4,
        title: "Monitor",
        price: 15000
    },
    {
        Id: 5,
        title: "Headphone",
        price: 2500
    }
];

// Shopping Cart Array

let cart = [];

// Display Products

function displayProducts(productArray){

    let output = "";

    productArray.forEach(function(product){

        output += `
        <div class="product">

            <h3>${product.title}</h3>

            <p>Price : ₹${product.price}</p>

            <button onclick="addToCart(${product.Id})">
                Add to Cart
            </button>

            <hr>

        </div>
        `;

    });

    document.getElementById("productList").innerHTML = output;

}

// Display Products Initially

displayProducts(products);


// Add To Cart Function

function addToCart(id){

    // Find Product

    let product = products.find(function(item){

        return item.Id === id;

    });

    // Check Product Exists

    let index = cart.findIndex(function(item){

        return item.Id === id;

    });

    if(index !== -1){

        cart[index].quantity++;

    }
    else{

        cart.push({

            Id: product.Id,

            title: product.title,

            price: product.price,

            quantity: 1

        });

    }

    updateCart();

}


// Update Cart

function updateCart(){

    // Cart Count

    document.getElementById("cartCount").innerHTML = cart.length;

    let output = "";

    cart.forEach(function(item){

        output += `

        <div>

            <h3>${item.title}</h3>

            <p>Quantity : ${item.quantity}</p>

            <p>Total Price : ₹${item.price * item.quantity}</p>

            <hr>

        </div>

        `;

    });

    document.getElementById("cartItems").innerHTML = output;


    // Grand Total

    let grandTotal = cart.reduce(function(total,item){

        return total + (item.price * item.quantity);

    },0);

    document.getElementById("grandTotal").innerHTML =
    "Grand Total : ₹" + grandTotal;

}