// let a = 10;
// let b = 20;
// console.log(a+b);



// // let s = prompt("Enter Your Name");
// // let age = Number(prompt("Enter Your Age"));
// // console.log(`Hello ${s}! You are ${age} years old.`);



// let number = 20;
//  if (number>=50){
//     console.log("Value is greater than 50");
//  }
//  else{
//     console.log("Value is lesser than 50")
//  }



//  let mark=35;
//  if(mark>=35){
//     console.log("pass");
//  }
//  else{
//     console.log("Fail");
//  }

// let age=Number(prompt("Enter Your Age"));

// if(age<=10){
//    console.log("Charlie Chaplin, Anjali, My Dear kuttichathan");
// }
// else if(age<=20){
//          console.log("VIP, Nanban, Saivam, Don, Remo");
// }
// else if(age<=30){
//    console.log("Premam, Ok Kanmani, Sita Ramam, Master");
// }
// else if(age<=50){
//    console.log("Good Night, Baasha, Annamalai, Padayappa");
// }
// else if(age<=70){
//    console.log("Pasamalar, Deiva Magan, Server Sundaram");
// }
// else{
//    console.log("Take Rest");
// }


// for loop odd or even

// for(let i = 1; i<=100; i++){

//    if(i%2 == 0){
//       console.log(i,"Given Value is Even")
//    } 

// }

// Positive or negative

// let num=5;

// if(num>0){
//    console.log("Positive");
// }
// else{
//    console.log("Negative");
// }


// Greatest of two numbers.


// let A=35;
// let B= 100;

// if(A>B){
//    console.log("A is Greater");
// }
// else{
//    console.log("B is Greater");
// }


// voting eligibility

// let age=10;

// if(age>=18){
//    console.log("Eligible to Vote");
// }
// else{
//    console.log("Not Eligibile to vote");
// }

// grade print

// let mark=60;

// if(mark<=50){
//    console.log("Grade = C");
// }
// else if(mark<=70){
//    console.log("Grade = B")
// }
// else if(mark<=85){
//    console.log("Grade = A")
// }
// else if(mark<=100){
//    console.log("Grade = A+")
// }
// else{
//    console.log("Fail");
// }

// leap year

// let year= 2016;

// if(year%400 == 0){
//    console.log("Leap year");
// }
// else if(year%4 == 0){
//    console.log("Leap year");
// }
// else{
//    console.log("Not a Leap year");
// }

// number divisible in both 3 and 5 
// let val= 45;

// if(val%3==0 &&  val%5==0){
//    console.log("Value divisible by both")
// }
// else if(val%3==0){
//    console.log("Value is divisible only by 3");
// }
// else if(val%5==0){
//    console.log("Value is divisible only by 5");
// }
// else{
//    console.log("Not divisible by both")
// }


// num div by 3 and 5 in for loop
// for(let i=1; i<=50; i++){
//    if(i%3==0 && i%5==0){
//       console.log(i);
//    }
// }


// greates of 3 numbers

// let a = 10;
// let b = 20;
// let c = 30;

// if(a>b && a>c){
//    console.log("A is Greater");
// }
// else if(b>a && b>c){
//    console.log("B is Greater");
// }
// else{
//    console.log("C is Greater");
// }


// calculator using switch statement

// let num1=Number(prompt("Enter a number: "));
// let num2=Number(prompt("Enter a number: "));
// let operator=prompt("Mention an operation");

// switch(operator){
//    case "+":
//       result = num1 + num2;
//       break;

//    case "-":
//       result = num1 - num2;
//       break;

//    case "*":
//       result = num1 * num2;
//       break;

//    case "/":
//       result = num1 / num2;
//       break;

//    default:
//       result = "Invalid information";
// }

// alert(`"result:" ${result}`);


// greatest of three number using nested if

// let x=10;
// let y=100;
// let z=30;

// if(x>y){

//    if(x>z){
//       console.log("X is greater");
//    }
//    else{
//       console.log("Z is greater");
//    }
//    if(y>x){
//       console.log("Y is greater");
//    }
//    else{
//       console.log("x is greater");
//    }
//    if(y>z){
//       console.log("Z is greater");
//    }
// }
// else{
//    console.log("All are equal");
// }


// Check whether a person is eligible for a 
// job (age above 18). If eligible, 
// check qualification.

// let age=18;
// let qualification=

// password 

// let arr = 123;


// i=1;
// while(i<=3){
//    let pass=Number(prompt("Enter new password"));
//    if(arr == pass){
//       alert("Login succesful")
//       }
//    else{
//       alert("Try again with different password")
//       i++;
//    }
//    if(i>3){
//       alert("Error");
//    }
// }


// multiple

// let i = 1;

// while(i<=50){
//    console.log("5 *" + i + " = " + (5 * i));
//    i++;
// }


// function per(name){
//    console.log("My name is" +name);
// }
// per(" Romilda");


// function add(a, b){
//    console.log(a+b);
// }
// add(3,5);


// function square(a){
//    console.log(a*a);
// }
// square(5);

// function evenOrOdd(a){
//    if(a%2 == 0){
//       console.log("Even")
//    }
//    else{
//       console.log("Odd")
//    }
// }
// evenOrOdd(41);

// function largeNumber(a, b){
//    if(a>b){
//       console.log("A is greater")
//    }
//    else{
//       console.log("B is greater")
//    }
// }
// largeNumber(10, 20)

// function factorial(a){
//    let fact = 1;
//    for (let i = 1; i<=a; i++){
//       fact=fact*i;
//    }
//    console.log(fact);
// }
// factorial(10);


// function positiveNegative(a){
//    if(a>0){
//       console.log("Positive")
//    }
//    else{
//       console.log("Negative")
//    }
// }
// positiveNegative(-1);

// function multiplication(a){
//    let i =1;

//    while(i<=10){
//       console.log(a * i);
//       i++;
//    }
// }
// multiplication(10);

// function studentMarks(a,b,c,d,e){
//    console.log(a+b+c+d+e + "/500");
// }
// studentMarks(83,75,90,70,80);


// function passFail(mark){
//    if(mark>=35){
//       console.log("Pass")
//    }
//    else{
//       console.log("Fail");
//    }
// }
// passFail(45);


// print numbers from 1 to 10

// let i = 1;
// while(i<=10){
//    console.log(i);
//    i++;
// }

// 10 to 1 in revserse
// let num = 10;
// while(num>=1){
//    console.log(num);
//    i--;
// }

// square of a number using return

// function square(a){
//    return a*a;
// }
// let result=square(5);
// console.log(result);

// odd or even in callback function

// function oddOrEven(num){
   
//    if(num % 2 == 0){
//       console.log("even")
//    }
//    else{
//       console.log("Odd");
//    }

// }

// function displayResult(oddOrEven,num){
  
//    oddOrEven(83);
// }
// displayResult(oddOrEven);


// 1.Decreasing Counter
// Create a counter starting from 10. Each function call 
// should decrease the value by 1.

// let count = 10;

// function counter(){
//     console.log(count);
//     count--;
// }
// counter();
// counter();
// counter();
// counter();
// counter();
// counter();
// counter();
// counter();
// counter();
// counter();

// 2.Bank Account
// Create a bank account with an initial balance of ₹5,000.
// Create an inner function to deposit money.

// function bankAccount(){
//     let balance = 5000;

// function depositMoney(amount){
//     balance = balance + amount;
//     console.log(balance);
// }
// return depositMoney;
// }
// let finalAmount= bankAccount();
// finalAmount(100);
// finalAmount(500);
// finalAmount(33);

// 3.Custom Counter
// Increase it by 5.

// let count = 0;

// function counter(){
//     console.log(count*5);
//     count++;
// }
// counter();
// counter();
// counter();
// counter();
// counter();

// Create a function to reverse a string.

// function reverse(str){
//     let word="";

//     for (let i = str.length-1; i>=0; i--){
//         word = word+str[i];
//     }
//     return word;    
// }
// console.log(reverse("student"));

// Create a function to count vowels in a string.

// function countVowels(str) {
//     let count = 0;

//     for (let i = 0; i < str.length; i++) {

//         if ("aeiou".includes(str[i].toLowerCase())) {
//             count++;
//         }

//     }

//     return count;
// }

// console.log(countVowels("javascript"));

// Create a function to check whether a number is prime.

// function checkPrime(num){

//     if(num<=1){
//         return "Not a prime";
//     }
//     for(let i = 2; i<num; i++){
//         if(num%i == 0){
//             return "Not a prime ";
//         }
//     }
//     return "prime";
// }
// console.log(checkPrime(9));

// function to check palindrom

// function checkPalindrom(str){
// let word = "";

// for(let i = str.length - 1; i>=0; i--){
//     word = word + str[i];
// }

//     if(word === str){
//         return "palindrome";
//     }
//     else{
//         return "Not a palindrome";
//     }
// }
// console.log(checkPalindrom("malayalam"));


// function to add all numbers in an array

// let arr = [1, 2, 3, 4, 5];

// function sumArray(arr){
//     let sum=0;

//     for(let i = 0; i<arr.length; i++){
//         sum = sum + arr[i];
//     }
//     return sum;
// }
// console.log(sumArray(arr));

// Practical challenge – Student Marks Analyzer
// Ask students to complete these tasks using array methods.
// let marks = [45, 80, 35, 90, 65, 25, 75];


// 1. Display the first 3 marks using slice().
// 2. Add 5 grace marks using map().
// 3. Find passed students using filter() (35 or above).
// 4. Calculate total marks using reduce().
// 5. Find the first mark greater than 80 using find().
// 6. Check whether 90 exists using includes().
// 7. Sort marks in ascending order using sort().

// let marks=[45, 80, 35, 90, 65, 25, 75];

// let mark = marks.slice(0,3);
// console.log(mark);

// let result=marks.map(marks=>marks+5);
// console.log(result);

// let pass=marks.filter(marks=>marks>=35);
// console.log(pass);

// let totalMark=marks.reduce((sum, marks)=>{
//     return sum+marks;
// },0);
// console.log(totalMark);

// let firstMark=marks.find(marks=>marks>80);
// console.log(firstMark);

// let existing=marks.includes("90");
// console.log(existing);

// let sorting=marks.sort()
// console.log(sorting);



// for(let i = 1; i<=5; i++ ){

// let pattern = "";

// for(let j = 1; j<=i; j++){
//     pattern = pattern + "*";
// }
// console.log(pattern);
// }

// let randomnum = 5;

// for (let i = 1; i<=5; i++){
//     let num = Number(prompt("Enter a number btw 1 to 5"));

//     if(num === randomnum){
//         alert("Number matched");
//         break;
//     }
//     else{
//         alert("try again");
//     }
// }


// for(let i = 1; i<=100; i++){
//     if(i%2==0){
//         console.log(i);
//     }

// }

// let i = 1;
// let sum = 0;

// do{
//     if (i%2==0){
//         sum = sum + i;
//     }
//     i++;
// }
// while(i<=100);

// console.log(sum);

// Create an arrow function without parameters that prints "Welcome to JavaScript".

// const str = ()=>{
//     console.log("Welcome to js");
// }
// str();

// let pin = 1234;

// let i = 1;
// while(i<=3){
//     let userpin=Number(prompt("Enter pin"));

//     if(pin==userpin){
//         alert("pin matched");
//     }
//     else{
//         alert("Try again");
//     }
//     i++;
// }

// if(i>3){
//     alert("account locked");
// }





// let sum ="";
// for(let i = 1; i<=10; i++){
//     let price = Number(prompt("Enter price"));

//      sum = sum + price; 

//     if(i == 0){
//         break;
//     }  
     
// }


// console.log(sum);

// let i = 1;
// while(i<=10){

//     console.log(i*100);
//     i++;
// }

// let num = 25;

// for(let i = 1; i<=25; i++){    
// let userInput=Number(prompt("Enter a number btw 1 to 30"));

//     if(num === userInput){
//         alert("Number matching");
//         break;
//     }
//     else{
//         alert("Try again");
//     }
// }


// let num = 5;
// let factorial ="1";

// for(let i = 1; i<=5; i++){
    
//     factorial = factorial * i;

//     console.log(factorial);
// }


// Create a student object with name, 
// age, department and five subject marks.

// let student = {
//     name:"Romi",
//     age:23,
//     department: "B. Tech CSE",
//     English: 90,
//     Maths: 70,
//     computer: 80,
//     Cloud: 75,
//     Webprogramming: 85,
// }

// Display all properties using dot notation.

// console.log(student.name);
// console.log(student.age);
// console.log(student.department);
// console.log(student.English);
// console.log(student.Maths);
// console.log(student.computer);
// console.log(student.Cloud);
// console.log(student.Webprogramming);

// Add a new property called city.

// student.city = "trichy";

// console.log(student.city);

// //Update the student's age.

// student.age = 30;

// console.log(student.age);

// Create an employee object with a method to 
// calculate annual salary.
// Use this to display employee name and salary.

// let employee = {
//     name: "romi", 
//     salary: 10000,
//     annualsalary : function(){
//         console.log("student name: " + this.name);
//         console.log("Annual salary: " + this.salary*12);
//     }
// };
// employee.annualsalary();

// Extract name and age using object destructuring.

// let employe = ["per", "age"];

// let [N, A] = employe;

// console.log(N);
// console.log(A);

// //Combine two arrays using the spread operator.

// let students = {name: "Romi", age: 23};
// let employeee = {...students, salary: 10000};

// console.log(employeee);

// Use forEach() to print all elements in a product array.
// Use for...of to calculate the total of an array of marks.
// Use for...in to display all keys and values of a student object.


// let subjects = ["english", "Maths", "Webprogramming"];

// subjects.forEach(function(subjects, index) {

//     console.log(index, subjects);
    
// });

// for(let subject of subjects){
//     console.log(subject);
// }

// for(let key in subjects){
//     console.log(key, subjects[key]);
// }


// Find the total of 5 subject marks using forEach().

// let mark = [20, 25, 30, 40, 45];
// let total = 0;

// mark.forEach(function(marks){
//      total = total + marks;
// });
// console.log(total);

// Find the sum of all numbers using for...of

// let num = [10, 20, 30, 40, 50];
// let sum = 0;

// for(let grade of num){

//     sum = sum + grade;
    
// }
// console.log(sum);

// Count the number of vowels in a string using for...of.

// let string = "javascript";

// let count = 0;

// for(let vowels of string){

//     if( "aeiou".includes(vowels)){
//         count++;
//     }
// }
// console.log(count);


// Bank Balance Application

// Create functions to:
// - Deposit money.
// - Withdraw money.
// - Check balance.
// Use: Return statement and function scope.


// let availableBalance = 5000;

// function deposit(){
//     let amount = Number(prompt("Enter amount to deposit: "));

//     if(amount > 0){
//         availableBalance = availableBalance + amount;
//         return "Amount deposited successfully";
//     }
//     else{
//     return"Try again by depositing amount";
//     }
// }

// function withdraw(){
//     let withdrawamt = Number(prompt("Enter Amount to withdraw: "));

//     if(withdrawamt > 100){
//         availableBalance = availableBalance - withdrawamt;

//         return " amount withdrawn successfully";
//     }
//     else if(withdrawamt > 5000){
//         return "Insufficient balance";
//     }
//     else{
//         return "Try again";
//     }
// }


// function checkbalance(){
//     return "Available Balance = " + availableBalance;
// }

// alert(deposit());
// alert(checkbalance());

// alert(withdraw());
// alert(checkbalance());

// Employee ID Generator
// Create a function that generates employee IDs using a counter.
// Use: Closure.


// function employeeid(){
   
//     let count =0;

//     function counter(){
//         count++;
//         console.log(count);
//     }
//     return counter;
// }
// let emp = employeeid();
// emp();
// emp();
// emp();
// emp();
// emp();


// Online Shopping Cart

// Create an array:
// let cart = ["Shirt", "Shoes", "Watch"];


// Perform:
// - Add a product.
// - Remove the last product.
// - Add a product at the beginning.
// - Remove the first product.
// Use: push(), pop(), shift(), unshift().


// let cart = ["Shirt", "Shoes", "Watch"];
// console.log(cart);

// cart.push("Dress");
// console.log(cart);

// cart.pop();
// console.log(cart);

// cart.unshift("bottle");
// console.log(cart);

// cart.shift();
// console.log(cart);



// Bank Account Object

// Create an object with:
// - Account holder name
// - Account number
// - Balance
// Create methods:
// - Deposit
// - Withdraw
// - Display balance
// Use: Object methods and this.


// let accountholder = {
//     name: "Romi",
//     accountNo: 1522041217207,
//     balance: 10000,
//     deposit: function(){
//         let depositmoney = Number(prompt("enter amount to be deposited: "));

//         if(depositmoney >= 100 ){
//             this.balance =  this.balance + depositmoney;
//             alert("Amount deposited successfully");
//     }
//     else{
//         alert("try again");
//     }
// },
//     withdraw: function(){
//         let withdrawamt = Number(prompt("enter amount to withdraw: "));

//         if(withdrawamt>100){
//             this.balance = this.balance - withdrawamt;
//             alert("Rupees: " + withdrawamt + "withdrawn");
//         }
//         else if(withdrawamt > this.balance){
//             alert("Insufficient balance");
//         }
//         else{
//             alert("Try again");
//         }
//     },

//     displaybalance: function(){
//         alert("Cuurent balance:" + this.balance);
//     }
// };


// accountholder.deposit();
// accountholder.displaybalance();

// accountholder.withdraw();
// accountholder.displaybalance();


