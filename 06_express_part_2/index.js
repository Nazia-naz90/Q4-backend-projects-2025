const express = require("express");
const { title } = require("process");

const app = express();

const PORT = 8000;
// ------------------------Middleware-----------------------------
app.use(express.json()); // Help to reade json data from request body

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

app.get("/books/:bookid",(request,response) => {
    const bookid = request.params.bookid;
    const bookFound = books.find((e) => { return e.id == bookid });

    if(!bookFound){
        return response.status(404).json({"Error": `'id' : ${bookid} Not Found...❌`})
    }
    else{
         response.json(bookFound)
        }  
})

// ----------------------- Post Rout (Only to Create Data)
app.post("/books",(request,response) => {
    const {title,author,year} = request.body;

    if (!title || title == "") {
        return response.status(400).json({"Error": `❌ title is required...`})
    }
    else if (!author || author == "") {
        return response.status(400).json({"Error": `❌ author is required...`})
    }
    else if (!year || year == "") {
        return response.status(400).json({"Error": `❌ year is required...`})

    }
    else {
           const id = books.length  + 1
           books.push({id,title,author,year});
           response.status(201).json(books)
    }    
})
// ----------------------- Patch Rout (Only to Update Data)
app.patch("/books/:bookid", (request, response) => {
    const bookid = parseInt(request.params.bookid);
    const updates = request.body;
    
    // Find the book index
    const bookIndex = books.findIndex((book) => book.id === bookid);
    
    if (bookIndex < 0) {
        return response.status(404).json({"Error": `Book with 'id': ${bookid} Not Found...❌`});
    }
    
    // Validate that at least one field is provided for update
    const allowedFields = ['title', 'author', 'year'];
    const providedFields = Object.keys(updates);
    const isValidUpdate = providedFields.some(field => allowedFields.includes(field));
    
    if (!isValidUpdate) {
        return response.status(400).json({
            "Error": "❌ At least one valid field (title, author, or year) is required for update"
        });
    }
    
    // Validate individual fields if provided
    if (updates.title !== undefined && (!updates.title || updates.title === "")) {
        return response.status(400).json({"Error": "❌ title cannot be empty"});
    }
    
    else if (updates.author !== undefined && (!updates.author || updates.author === "")) {
        return response.status(400).json({"Error": "❌ author cannot be empty"});
    }
    
    else if (updates.year !== undefined && (!updates.year || updates.year === "")) {
        return response.status(400).json({"Error": "❌ year cannot be empty"});
    }
    else {
        // Perform the update
        books[bookIndex].title=updates.title
        books[bookIndex].author=updates.author
        books[bookIndex].year=updates.year
    }
    
    response.json({
        "message": `Book with id ${bookid} updated successfully ✅`,
        "book": books[bookIndex]
    });
});

// ------------------------ Delete Rout (Only to Delete Data)
app.delete("/books/:bookid", (request, response) => {
    const bookid = parseInt(request.params.bookid);
    
    // Find the book index
    const bookIndex = books.findIndex((book) => book.id === bookid);
    
    if (bookIndex === -1) {
        return response.status(404).json({"Error": `Book with 'id': ${bookid} Not Found...❌`});
    }
    
    // Remove the book from the array
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    response.json({
        "message": `Book with id ${bookid} deleted successfully ✅`,
        "deletedBook": deletedBook
    });
});

// -----------------------------------------------------
app.listen(PORT , () => {
console.log("Server is Up and running on this port:8000");
})
