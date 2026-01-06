const {books} = require("../model/books_data");

exports.getAllBooks = (request,response) => {
    response.json(books)
}

exports.getAllBooksById = (request,response) => {
    const bookid = request.params.bookid;
    
    const bookFound = books.find((e) => { return e.id == bookid });

    if(!bookFound){
        return response.status(404).json({"Error": `'id' : ${bookid} Not Found...❌`})
    }
    else{
         response.json(bookFound)
        }
}

exports.createBook = (request,response) => {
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
}

exports.updateBook = (request, response) => {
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
}

exports.deleteBook = (request, response) => {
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
}