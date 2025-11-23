//unpacking or destructing object properities

let L=[10,20,30];
console. log(L.length); //existing of property array object
[a,b, c]=L; //unpacking
console.log(a,b,c);



class Box{

    //initializes
    constructor(h,w,d)
    {
        this.height=h;  //class level instance variables
        this.width=w;
        this.depth=d;
    }

}

b1=new Box(4,3,2);
const {height,width,depth}=b1; //unpacking of class requires variable keyword
console.log(height, width, depth);