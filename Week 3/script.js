//we write Vue app in the form of object
const app = new Vue({ // options object >well defined object
    el: "#app",  //Represents the element where we are going to mount our Vue instance/application
    data: {//independent properties/values that we are passing to HTML       , whatever variables used in HTML is defined in "data" prop
        message: "Hello MAD 2 Students",
        myClass: 'green',
        seen: false,
        // seen: true,
        myArr: ["mad1", "mad2", "dbms", "pdsa2", "SC"], //iterable
        // movie: "abc", 
        movie: "", 
        firstname: "Shivani", //existing property
        lastname: "Varma",    //existing property
        // fullname: "Shivani Varma"  //derived property 
    },
    // methods:{//manually triggered functions
    //     logMovie: function(){
    //         console.log(this.movie)
    //     }
    // },
    computed: { //derived properties: properties which depend on other data/existing properties called computed/derived properties
        fullname: function(){    //function of existing property
            return this.firstname + " " + this.lastname
        },
        sequel: function(){
            return this.movie+" "+ 2 
        }
    },
    watch:{ //watcher keeps looks/monitors/checks for changes in existing data properties
        // movie(){
        //     console.log("movie has changed")
        // },

        // data_property_name(new_value, old_value){}
        movie(new_value,old_value){
        // movie(old_value,new_value){
            console.log(`movie has changed from ${old_value} to ${new_value}`)
        }

    } 

})
// const app =new Vue({}) >>> app = Flask()

// const myObj = {
//         name:"Vishal",       >custom object(data structure)
//         age:20
//     }
    

//such properties which are dependent on existing data properties are called as computed properties, they get re-rendered as and when the dependent data property changes,UI reacts to it 

//UI = FUNCTION OF(current state of data property)= F(depends(react) on current values/state of data property)=F(object defined in Vue app)> Reactivity- ability of HTML to react, as and when the data property changes
// whenever a data property changes, the UI re-renders(changes) automatically to reflect the changed value
//maths> y=x+2, y=f(x) 
//watcher looks for a change in the existing property