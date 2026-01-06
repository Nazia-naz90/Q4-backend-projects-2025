const express = require('express');
const {getAllAuthors,createAuthor,updateAuthorById,deleteAuthorById} = require('../controllers/author.controller')
const router = express.Router();

// ------------------------------- AUTHOR API -----------------------

// Get Authors
// GET api/v1/authors
// GET api/v1/authors?search=xxxxxxxxxxxxxx
router.get('/',getAllAuthors)

// Create Author
// POST api/v1/authors
// POST api/v1/authors?search=xxxxxxxxxxxxxx
router.post('/',createAuthor)

// Update Author
// PATCH api/v1/authors
// PATCH api/v1/authors/:id
router.patch('/:id',updateAuthorById)

// Delete Author
// DELETE api/v1/authors
// DELETE api/v1/authors/:id
router.delete('/:id',deleteAuthorById)

module.exports = router