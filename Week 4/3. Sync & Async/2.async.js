function sum(){
    console.log("Sum");
}

function difference(){
    console.log("Difference");
}

function product(){
    console.log("Product");
}

sum(); //sync call

//async call
setTimeout(()=>{
    difference();
}, 2000)

//sync call
product();