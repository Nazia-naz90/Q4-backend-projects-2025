// Books Routers File
const express = require('express');
const {getAllBook,createBook,deleteBookById,updateBookById} = require('../controllers/books.controller')
const router = express.Router();

// GET All Books With This API
// GET /api/v1/books
// GET /api/v1/books?authorId=xxxxxxxxxxxxx
// GET /api/v1/books?bookId=xxxxxxxxxxxxxxx
// GET /api/v1/books?search=book 1
router.get('/', getAllBook)

// Create Book
// POST /api/v1/books
router.post('/',createBook)

// Update Book 
// PATCH /api/v1/books/:id
router.patch('/:id',updateBookById)

// Delete Book Existing Data
// DELETE /api/v1/books/:id
router.delete('/:id',deleteBookById)


module.exports = router