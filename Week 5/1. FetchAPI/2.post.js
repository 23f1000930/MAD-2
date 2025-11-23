fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  body: JSON.stringify({ title: "horary" }), //object is language specific construct so we need to convert it into string usimg JSON.stringify
})
  .then((res) => {
    console.log(res.status);
  })
  .catch((err) => {
    console.log(err);
  });