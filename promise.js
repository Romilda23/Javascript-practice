// Task using promises in JavaScript
// •	User orders a product.
// •	Website sends request to server.
// •	Server checks stock availability.
// •	If available → Order Successful.
// •	If unavailable → Product Out of Stock.

                                    let newPromise = new Promise((resolve, reject) => {
                                        let stock = prompt("Enter the stock availability (true/false): ");

                                        if (stock){
                                            resolve("Order succcessful");
                                        }
                                        else{
                                            reject("Product out of stock");
                                        }
                                    });

                                    newPromise
                                    .then((message) =>{
                                        console.log(message);
                                    })
                                    .catch((error) => {
                                        console.log(error);
                                    });


// Course Registration
// •	Create a Promise for course registration.
// •	Resolve with "Registration Successful".
// •	Display the result.
// resolve() and reject()


                                    let courseReg = new Promise((resolve, reject) => {
                                        let registeration = true;
                                        
                                        if(registeration){
                                            resolve("Registeration Successfull");
                                        }
                                        else{
                                            reject("Registeration failed");
                                        }
                                    });

                                    courseReg
                                    .then((message)=>{
                                        console.log(message);
                                    })
                                    .catch((error) => {
                                        console.log(error);
                                    })
                                    .finally(() => {
                                        console.log("Thank you");
                                    });



// Student Result
// •	Create a Promise.
// •	Student mark = 75.
// •	If mark is 35 or above, resolve with "Pass".
// •	Otherwise, reject with "Fail".


                                    let studentResult = new Promise((resolve, reject) => {

                                        let mark = Number(prompt("Enter your mark: "));

                                        if(mark>=35){
                                            resolve("Pass");
                                        }
                                        else{
                                            reject("Fail");
                                        }
                                    });

                                    studentResult
                                    .then((message) =>{
                                        console.log(message);
                                    })
                                    .catch((error) => {
                                        console.log(error);
                                    });


// Bank Balance
// •	Create a Promise.
// •	Resolve with "Your account balance is ₹10,000".
// •	Use .then() to display the result.


                                    let bankBalance = new Promise((resolve, reject) => {
                                        let balance = 60000;

                                        if(balance){
                                            resolve("Your bank Balance is : " + balance);
                                        }
                                        else{
                                            reject("Your account is with low balance");
                                        }    
                                    });

                                    bankBalance
                                    .then((message) => {
                                        console.log(message);
                                    });

// ATM Withdrawal
// •	Available balance = ₹5,000.
// •	Withdrawal amount = ₹7,000.
// •	If the amount exceeds the balance, reject with "Insufficient Balance".
// •	Handle the error using .catch().


                                    let atmWithdrawal = new Promise((resolve, reject) => {
                                        let availableblnc = 5000;
                                        let withdrawalAmount =Number(prompt("Enter the amount you want to withdraw: "));

                                        if(withdrawalAmount < availableblnc){
                                            resolve("Withdrawal Successful");
                                        }
                                        else{
                                            reject("Insufficient Balance");
                                        }
                                    });

                                    atmWithdrawal
                                    .then((message) => {
                                        console.log(message);
                                    })
                                    .catch((error) => {
                                        console.log(error);
                                    });




