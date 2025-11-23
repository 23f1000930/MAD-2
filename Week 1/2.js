let myfoo=function(a,b){return a+b;}; //"myfoo" is a reference to a function body

let f1=90

console.log(f1); //reference to single value
console.log(myfoo); //variable with object refrence to a function
console.log("Sum is : "+myfoo(5,6));


let mysum=(a,b) => a+b; //shorter syntax
let wish=() =>{return "Hello, welcome to js"}
let wish2=() =>("Hello, welcome to js 2")
let myprint= v => "Hello, v = "+v;//single parameter and just return
let myprod=(a,b)=>{
    let c=a*b;
    return c
}

console.log(mysum(2,4));
console.log(wish());
console.log(wish2());
console.log(myprint(55));
console.log(myprod(2,5));