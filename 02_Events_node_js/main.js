// const fs = require("fs");

// console.log("Starting the program..........🌟")

// const content = fs.readFile("file.txt", "utf-8" , (error, data)=>{
//     if(error){
//         console.log("This is an error❌");
//         return
//     }
//     console.log(data);
// });

// console.log("Ending the program....🔚")

//-----------------------------------------------------------

const Emitter = require("events");
const eventEmitter = new Emitter();

// // "Event Start (Sunta Hai) 
// eventEmitter.on("greet", (userName)=>{
//     console.log(`Hi! 👋 ${userName} I am greet event listener  `)
// })

// // "Event End (Bolta Hai)
// eventEmitter.emit("greet", "Nazia Naz");

const listFunction = ()=>{
    console.log("ALLAH HIFIZ")
}

// Event Created
eventEmitter.once("bye", listFunction)

// Event Ended
// eventEmitter.emit("bye", "Nazia Naz");
eventEmitter.removeListener("bye", listFunction);
console.log(eventEmitter.listeners("bye"))
