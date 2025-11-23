var a=90; //global variable
const PI=3.14
function f1(){
    console. log("a inside f1 : "+a);
    a=55;
    // PI=90 //can't modify, gives error
}

console. log("a outside of all functions : "+a);
f1(); //calling
console. log("a outside of all functions after f1 call : "+a);


//Variables which are temperary abvailable inside function/block declared using let/const
function f2(){
    for(let i=0;i<5;i++){
        console. log("\n="+i);
    }
    // console. log("i after loop : "+i); //gives error as i is dead after for loop or its scope is over
}

f2();