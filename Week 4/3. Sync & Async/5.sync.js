function sum(callback1, callback2, a, b) {
  //multiple callbacks
  var r = a + b;
  callback1(r);
  callback2(r);
}

function display(result) {
  console.log(result);
}

function increment(result) {
  result++;
  console.log(result);
}

//calling them
sum(display, increment, 67, 3);
