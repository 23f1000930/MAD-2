// fetch api syntax
//This code is runing on the client side/browser
//Whenever we have a success in amy promise then code inside .then() will be executed
//Whenever we have a failure in any promise then code inside .catch() will be executed

/*
"fetch" call returns a promise, if promise is resolved then "then" block will be executed & then the 
promise returns a response object otherwise "catch" block will be executed. Same for "then" block which 
also returns a promise, if promise is resolved then next "then" block will be executed otherwise
"catch" block will be executed
*/


//GET request

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "GET", //or POST, PUT, DELETE (by default it is GET)
}) //this returns a promise, if promise is resolved then "then" block will be executed otherwise "catch" block will be executed
  .then((res) => {   //"res" is the response object which contains the response from the server
    return res.json();
  })// this "then" again returns a promise
  .then((data) => {
    // posts.innerHTML = data.map((item)=>{
    //     return `<div>${ item.title }</div>`
    // })
    // console.log(data);
    //or

    const posts_div = document.getElementById("posts");
    data.forEach((elem) => {
      const elem_div = document.createElement("div");
      elem_div.innerHTML = elem.title;
      posts_div.appendChild(elem_div);
    });

  })
  .catch((err)=>{
    console.log(err)
  });
