/*
Async/Await: These two keywords
async: makes a function to return a promise
await: Makes an async function wait for promise
*/

function walkDog() {
  return new Promise((resolve, reject) => {
    resolve("U walk the dog!");
  });
}

function cleanRoom() {
  return new Promise((resolve, reject) => {
    const stat = true;
    if (stat) {
      resolve("U cleaned the room!");
    } 
    else {
      reject("U clean the Room failed!");
    }
  });
}

function takeOutTrash() {
  return new Promise((resolve, reject) => {
    resolve("U take out Traşh!");
  });
}

//await can be used only inside async function
async function doAll() {
  try {
    const dog = await walkDog(); //wait until promise
    console.log(dog);

    const room = await cleanRoom(); //wait until promise
    console.log(room);

    const trash = await takeOutTrash(); //wait until promise
    console.log(trash);

    console.log("You did aal the works! !! ");
  } catch (err) {
    console.log(err);
  }
}

doAll();
