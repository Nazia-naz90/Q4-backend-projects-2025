const express = require("express");
const booksRoutes = require("./routes/books.routes");
const studentsRoutes = require("./routes/students.routes");
const { title } = require("process");

const app = express();

const PORT = 8000;
// ------------------------Middleware-----------------------------
app.use(express.json()); // Help to reade json data from request body
// ------------------------------Routes
app.use("/books",booksRoutes);
app.use("/students",studentsRoutes);

// -----------------------------------------------------
app.listen(PORT , () => {
console.log("Server is Up and running on this port:8000");
})
