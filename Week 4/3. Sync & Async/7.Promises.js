/*
- Promises: It is an object/instance which created/defined using predefind class/constructor 'Promise'.
- It is used to handle asynchronous operations in JS.
- It represents a value which may be available now, or in future or never.
- It has 3 states: Pending, Resolved(fulfilled), Rejected.
- It is used to avoid callback hell.
*/

/*
- Promise: It is an object/instance
- It manages async operations
- Promise returns : Pending, resolved or rejected
- Syn:
    new Promise(resolve, reject) => {async code}
*/

/*
We use the Promise keyword when you want to say:
“This function will finish later. I promise to give you the result in the future—success or failure.”
A Promise is a guarantee that a function will return a future value
—not immediately, but eventually.


*A function that returns a Promise guarantees that:
- It will return something
- Either success value (resolve)
- Or error value (reject)
- But it will never leave you hanging
*/

/*
We can use .then() ONLY if the function returns a Promise
*/

function walkDog() {
  return new Promise((resolve, reject) => {
    resolve("U walk the dog!");
  });
}

function cleanRoom() {
  return new Promise((resolve, reject) => {
    resolve("U clean the Room!");
  });
}

function takeOutTrash() {
  return new Promise((resolve, reject) => {
    resolve("U take out Traşh!");
  });
}

//calling the function with promises
walkDog()
  .then((value) => {console.log(value);return cleanRoom();})
  .then((value) => {console.log(value);return takeOutTrash();})
  .then((value) => {console.log(value);console.log("You finished all!");});
