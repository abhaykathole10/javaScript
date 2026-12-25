/* 
    Promise has three states:
    1. Pending - Initial state; operation is not settled yet.
    2. Fulfilled - Operation completed successfully (resolve).
    3. Rejected	- Operation failed (reject).
*/

const pr = new Promise((resolve, reject) => {
  const age = 14;

  if (age > 18) {
    resolve("Welcome Sir!");
  } else reject(new Error("You are underage kid"));
});

pr.then((res) => {
  console.log(res);
}).catch((error) => {
  console.log(error);
});

/*
    - A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.
    - resolve() and rejects() tells whether the operation was a success or a failure
    - and try() and catch() is used to consume those results
*/
