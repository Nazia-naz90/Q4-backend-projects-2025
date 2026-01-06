// routes\book.routes.js
const express = require('express');
const {getAllBook,createBook,deleteBookById,updateBookById} = require('../controllers/books.controller')
const {getBookValidateMiddleWare,createBookValidateMiddleWare,updateBookValidateMiddleWare,deleteBookValidateMiddleWare} = require('../middlewares/book.validation.middleware')
const router = express.Router();

// GET All Books With This API
// GET /api/v1/books
// GET /api/v1/books?authorId=xxxxxxxxxxxxx
// GET /api/v1/books?bookId=xxxxxxxxxxxxxxx
// GET /api/v1/books?search=book 1
router.get('/', getBookValidateMiddleWare ,getAllBook)

// Create Book
// POST /api/v1/books
router.post('/',createBookValidateMiddleWare,createBook)

// Update Book 
// PATCH /api/v1/books/:id
router.patch('/:id',updateBookValidateMiddleWare,updateBookById)

// Delete Book Existing Data
// DELETE /api/v1/books/:id
router.delete('/:id',deleteBookValidateMiddleWare,deleteBookById)


module.exports = router