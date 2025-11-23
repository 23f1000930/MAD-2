function sum(){
    console.log("Sum");
}

function difference(){
    let t = 0;
    for (let i = 0; i < 1e15; i++) {
        t += i;
    }
    console.log("Difference");
}

function product(){
    console.log("Product");
}

sum(); //sync call

//async call
difference();

//sync call
product();