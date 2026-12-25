//Task 1: Division Calculator

// Create a calculator that accepts two numbers.

// Requirements:

// Divide the first number by the second number.
// If the second number is 0, throw an error.
// Handle the error using try and catch.

function divcalculator(){
    let num1 = 10;
    let num2 = 2;
    let result;

    try{
        if(num2 === 0){
            throw new error("Number cannot be divided by zero");
        }
        else{
            result = num1 / num2;
            console.log("the result is:" + result);
        }
    }
    catch(error){
        console.log(error.message);
    }
    finally{
        console.log("The number has been divided sucessfully");
    }
}
divcalculator();


// Task 2: Bank Withdrawal

// Create a bank withdrawal program.

// Requirements:

// Initial balance = ₹5,000.
// Accept withdrawal amount.
// If amount is greater than balance, throw an error.
// If amount is 0 or negative, throw an error.
// Otherwise, display remaining balance.
// Use finally to display "Transaction Completed".

function bankwithdrawal(){
    let initialbalance = 5000;
    let withdrawalamount = Number(prompt("Enter the amount you want to withdraw:"));

    try{
        if(withdrawalamount>initialbalance){
            throw new error("Insufficient Balance");
        }
        else if(withdrawalamount<=0){
            throw new error("Invalid Amount");
        }
        else{
            console.log("Remaining balance = " + (initialbalance - withdrawalamount));
        }
    }
    catch(error){
        console.log(error.message);
    }
    finally{
        console.log("Transaction Completed");
    }
}
bankwithdrawal();