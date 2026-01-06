const express = require("express");
const { request } = require("http");
const app = express()

// get response from server
app.get("/" , (request,response) => response.end("Hello! Welcome to localhost : 8000"));
app.get("/contact" , (request,response) => response.end("Welcome to Contact page...!"))
app.get("/about" , (request,response) => response.end("Welcome to About page...!"))
// --------------------------------------------------------------------------------

app.post("/news" , (request,response) => response.end("Updated News...!"))

app.listen(8000 , () => {
console.log("Server is Up and running on this port:8000");
})
