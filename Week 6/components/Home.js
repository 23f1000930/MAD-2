// below is named export of a component
const Home = {
    template: `<div>
    <h1>Hello This Home Component</h1>
    <h2>Learning Vue Router</h2>
    <router-view></router-view>
    </div>` 
    /*
    if we want to render child then we have to give placeholder in parent component 
    which is <router-view></router-view>
    */
}

/*
Whenever entire html of a component is loaded or template is loaded/rendered
then that entire html is wrapped/encloded inside a single parent/root element (div)
*/


export default Home
//IMPORTING FOR DEFAULT EXPORTS
// import Home from 'file_path'




//EXPORTING MULTIPLE THINGS WITHOUT default

//1.
// const Home3 = 5
// const Home4 = 5
// module.exports = {
//     Home2,
//     Home3
// }

//2.
// export const Home2 = 5
// export const Home3 = 10

//SAME IMPORTING FOR NON DEFAULT EXPORTS

// import {Home2, Home3} from 'file_path'