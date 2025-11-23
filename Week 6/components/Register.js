export default {
    template: `<div>
                <h1>This  is a Register Component</h1>
                <h2>Your credentials are added, click on register</h2>
                <button @click="register">Register(take me to Dashboard Page)</button>
               </div>`,
               //"register" (on button) refers to a method present in the component itself
    data: function(){
        return {
            username: "Adarsh",
            role: "Admin"
        }
    },
    methods:{
        register: function(){
            // actual addition of data to db happens or actual registration happens here

            //Way defined below for navigation is known as string template navigation
            // this.$router.push(`/home/${this.username}/dashboard`)

            //Way defined below for navigation is known as prgrammatic navigation
            this.$router.push({name: 'dash', params: {user: this.username}, query: {role: this.role}}) 
            //it will create a complete endpoint & redirect to that endpoint
            // '/home/Adarsh/dashboard?role=admin'
        }
    }
}