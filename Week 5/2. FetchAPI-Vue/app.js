new Vue({
  el: "#app",
  template: `<div> 
                    <h1>All Fruits</h1>
                    <ul>
                        <li v-for="fruit in fruits" :key="fruit.id">
                            {{ fruit.emoji }} : {{ fruit.price }}
                        </li>
                    </ul> 
                    <div>
                        <h1>Add Fruit</h1>
                        <input v-model="newFruit.emoji" placeholder="Emoji"/>
                        <input v-model="newFruit.price" placeholder="Price"/>
                        <button @click="addFruit" >Add Fruit</button>
                    </div>
                </div>`,
  data() {
    return {
      fruits: [],
      newFruit: { emoji: "", price: 0 },
    };
  },
  methods: {
    getFruits() {
      fetch("http://localhost:5000/fruits", {
        mode: "cors",
        headers: { "Access-Control-Allow-Origin": "*" },
      })//mode & headers are not necessary if CORS is handled properly in backend
        .then((res) => res.json())
        .then((data) => {
          this.fruits = data;
          console.log(this.fruits);
        });
    },
    addFruit() {
      fetch("http://localhost:5000/fruits", {
        method: "POST",
        headers:{
            'Content-Type': 'application/json'  //necessary to tell backend that we are sending json data to it
        },
        body: JSON.stringify(this.newFruit)
      }).catch(err=> "error while adding")

      this.getFruits();

    },
  },
  created() {
    this.getFruits();
  },
});
