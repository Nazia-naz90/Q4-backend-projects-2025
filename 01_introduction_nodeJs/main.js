// console.log("Hello! I am Nazia.Welcome to my JavaScript Course!")

// CUSTOM MODULE
// const fs = require("fs")

// const result = fs.readFileSync("info.txt","utf-8")
// console.log("Result: 😎 🙋‍♀️ ",result)
//================================================

// 3rd PARTY MODULE
const fs = require('fs');
const myFiles = fs.readFileSync("./nazia.js", "utf-8");
console.log("Result", myFiles);
