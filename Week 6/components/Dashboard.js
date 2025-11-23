//below is an unnamed export of a component
export default {
    template: `<div>
                    <h1>Welcome to {{$route.params.user}}'s Dashboard</h1>
                    <h2>Your role is {{$route.query.role}}!</h2>
                </div>`
}
//If this component is rendered then this component have access to $route object or corresponding active route info
//here, we do accessing of parameter/query-parameter/dynamic part of an endpoint/route using $route object
/*
current active route represents a "route" object which contains all the info about that route 
in "$route.params.user" we are accessing the dynamic part/parameter of the route/endpoint &
in "$route.query.role" we are accessing the query-parameter part/parameter of the route/endpoint
*/