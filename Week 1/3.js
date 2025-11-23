/*
Class named "Box" contains three properties height, width & depth these are also called data members
/data elements/member functions of class named "Box" as per the blueprint

"constructor" is a special function which is available inside class used to initialize/set data 
members of class to a particular value
*/


class Box{

    //private properties
    #height;
    #width;
    #depth;

    //initializes
    constructor(h,w,d)
    {
        this.#height=h;  //class level instance variables
        this.#width=w;
        this.#depth=d;
    }

    set height(h){
        this.#height=h;
    }

    set width(w){
        this.#width=w;
    }

    set depth(d){
        this.#depth=d;
    }

    get width(){
        return this.#width;
    }

    volume ( )
    {
    return this.#height*this.#depth*this.#width;
    }

}

//instances of Box
b1=new Box(2,3,2);  //object of the class named "Box"
console.log(b1.volume());
b1.height=10 //setter --->mutator
console.log(b1.volume());
console.log(b1.width); //getter--->accessor