function walkDog(callback) {
  //multiple callbacks
  console.log("U walk the dog!");
  callback();
}

function cleanRoom(callback) {
  console.log("U clean the room!");
  callback();
}

function takeOutTrash(callback) {
  console.log("U take out trash!");
  callback();
}

walkDog(() => {
  cleanRoom(() => {
    takeOutTrash(() => {
      console.log("You did all the works");
    });
  });
});
