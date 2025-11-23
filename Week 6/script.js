//we have to make sure that script.js starts acting as a module
//by adding type="module" in the script tag of index.html
import Register from './components/Register.js';
import Profile from './components/Profile.js';
import Home from './components/Home.js';
import Dashboard from './components/Dashboard.js';
import NotFound from './components/NotFound.js';

//mapping routes to components
const routes = [
    //{path: "", component:"rendered_component_name"}
    {
        path: '/home/:user', // '/home/ram/dashboard' --> home=>static part, ram=>dynamic part & dashboard=>extended static part
        name: 'home', //we can use "name" to access a endpoint/route directly instead of using whole path
        component: Home,
        children: [
            {path: 'dashboard', name:'dash', component: Dashboard},
            //configuring a route of a component within another route of a component:nested route
            {path: 'register', name:'reg' , component: Register}
        ]//Dashboard & Register are acted as a sub/nested-components of Home component
    },
    {path: '/profile/:username', component: Profile},
    {path: '*', component: NotFound},
]

//creating router instance so that vue app can understand routes
const router = new VueRouter({  //options object of vue router
    routes: routes
})

const app = new Vue({  //options object of vue app
    data: {
        myName: ""
    },
    methods: {
        goBack: function(){
            this.$router.go(-1) //go back to previous route
            //this.$router.go(0) //refresh/reload the current route/component
            //$router keeps track the complete history of visited routes
        }
    },
    router
}).$mount('#app')

/*
we have created routes in a new variable-->configure that with vue router object
-->then, configure that vue router object with vue app instance/object
*/
 




// const app = new Vue({router}).$mount('#app')
// some page to render ---> component ---> /home
// Home ---> /home 
// Dashboard(HTML) ---> /dashboard/<myName>(parameter) (endpoint)
// Profile ---> /profile?role=admin(query-parameter)
// /profile/mad2 ---> mad2's profile
// /profile/himanshu
// /profile/<username> 

// home.html ----> /api/home

// @app.route('/profile/<username>')  ===>dynamic endpoint
// def profile(username):
//     # fetch info based on username
//     return render_template(profile.html)

// '/home/user' ---> C1
// '/home/user/dashboard' ---> C2 
// '/home/user/register' ---> C3

// {path: '/home/user/:name', component: C1}
// {path: '/home/user/dahsb', component: C2}
// {path: '/home/user/reg', component: C3}
//:name=>dynamic part of endpoint
//ref=>static part of endpoint

// url:  /home/<user> ---> Home
// url:  /home/<user>/dashboard ---> Dashboard
// url:  /home/<user>/register ---> Register
// url:  /profile/<username> ---> Profile
// url: anything ---> NotFound


// url: /home/register/register

// {
//     user: "Adarsh",
//     role: "admin"
// }


//when want to show some thing on a page we render a component if it is multi page/component app

//backend endpoint---> frontend route ---> component

//endpoint in flask now act as a route in vue & html in flask act as a component

//client retrives all components at once from server & then vue router shows/hides them based on route
//if we to see one component then other components are hidden but still present in the memory &
// if we do nvigation then the hidden component is shown & the visible component is hidden or
// one component is replaced by another component in the memory
//that is the reason we call it SPA(single page application)

//But in flask every change of endpoint making a new request which loads/rensers  a new page from server to client
//which is slow as compared to SPA where all components are loaded at once from server to client in a single request
// &(we simply switching) then client side routing is done by vue router which is fast

//components are like objects