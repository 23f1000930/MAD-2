//Call back functions : I will call you later
//setTimeout (<arg>,<millisec>) - arg is a function which will be called after sometime(millisecs)

// Read a file - we can print
// Network request - I can process after its response
// Interactin with db - process after my search

function hello(callback) {
  //do some callback
  console.log("Hello"); //processing
  callback();
}

function goodBye() {
  console.log("Good Bye!");

  //dynamically modifying html content through js
  document.getElementById("myh4").innerHTML ="After hello, processed good bye!"; //for testing in browser
}

hello(goodBye);
