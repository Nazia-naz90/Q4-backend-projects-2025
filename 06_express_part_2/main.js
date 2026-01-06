const express = require("express");
const { title } = require("process");
const fs = require("node:fs");

const app = express();

const PORT = 8000;

const authCheck = ((request,response,next) =>{
      const log = `\n ${Date.now()} method ${request.method} Middleware Auth Check passed ✅ on path: ${request.path}`

      fs.appendFileSync("logs.txt",log, "utf-8");
      response.end("Hi! You are Authenticated User ✅")
      console.log("You are Authenticated User...✅");
      
      next();
//    if (request.headers.key == "3243512"){next()}
//    else {response.end("You are not authorized User ❌")} 
}) 

// ------------------------Middleware-----------------------------

// app.use(authCheck); // Help to check User Authentication on all Routs

// -----------------------Data --------------------------------
const books = [
    {id:1 ,title: "Twelfth Nights",author: "William Shakespeare",year:1602},
    {id:2 ,title: "King Lear",author: "William Shakespeare",year: 1606},
    {id:3 ,title: "The Tempest",author: "William Shakespeare",year: 1611},
    {id:4 ,title: "Doctor Faustus",author: "Christopher Marlowe",year:1604},
    {id:5 ,title: "Julius Caesar",author: "William Shakespeare",year: 1599},
    {id:6 ,title: "Rape Of the lock (Poetry)",author: "Alexander Pope",year: 1712},
    {id:7 ,title: "Pride and Prejudice",author: "Jane Austen",year: 1813},
    
]

// -----------------------Routs--------------------------------
// ----------------------- Get Rout (Only to Fetch Or Get Data)
app.get("/books", (request,response) => {
    response.setHeader("x-Info", "Books_Library")
    response.json(books)
})

app.get("/books/:bookid",authCheck,(request,response) => {
    const bookid = request.params.bookid;
    const bookFound = books.find((e) => { return e.id == bookid });

    if(!bookFound){
        return response.status(404).json({"Error": `'id' : ${bookid} Not Found...❌`})
    }
    else{
         response.json(bookFound)
        }  
})
// -----------------------------------------------------
app.listen(PORT , () => {
console.log("Server is Up and running on this port:8000");
})
