// case 1: where website not found (goes into catch block)
// fetch("https://jjalskdjfoiyyq.ald")
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => console.log("some error happened"));




// case 2: where server is responding with error code like 404 or server error(5xx)
//does not go into catch block
fetch("https://www.mailersend.com/help/rest-api-response-codes/lkjji")
  .then((res) => {
    console.log(res.status);
    //return res.json(); //gives error
    // throw new Error;  //manually throwing an error
  })
  .catch((err) => console.log("some error happened"));


//Any error happening in the "then" block can be caught in the "catch" block
//Any error happen in "then" block then js goes into "catch" block