const express = require("express");
const {books} = require("../model/books_data")
const router = express.Router();
const {getAllBooks,getAllBooksById,createBook,updateBook,deleteBook} = require("../controllers/book.controller");
const {getAllBookMid} = require("../middlewares/book.middleware");

// ------------- Get Rout (Only to Read Data)
router.get("/",getAllBookMid ,getAllBooks);
// ------------- Get Rout by ID (Only to Read Data)
router.get("/:bookid", getAllBooksById);
// ------------ Post Rout (Only to Create Data)
router.post("/",createBook);
// ----------- Patch Rout (Only to Update Data)
router.patch("/:bookid", updateBook);
// ----------- Delete Rout (Only to Delete Data)
router.delete("/:bookid", deleteBook);

// --------------- Default Export
module.exports = router;