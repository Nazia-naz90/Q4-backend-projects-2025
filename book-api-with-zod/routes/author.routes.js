// routes\author.routes.js
const express = require("express");
const {
  getAllAuthors,
  createAuthor,
  updateAuthorById,
  deleteAuthorById,
} = require("../controllers/author.controller");
const {
  getAuthorValidateMiddleWare,
  createAuthorValidateMiddleWare,
  updateAuthorValidateMiddleWare,
  deleteAuthorValidateMiddleWare
} = require("../middlewares/author.validation.middleware");
const router = express.Router();

// ------------------------------- AUTHOR API -----------------------

// Get Authors
// GET api/v1/authors
// GET api/v1/authors?search=xxxxxxxxxxxxxx
router.get("/", getAuthorValidateMiddleWare, getAllAuthors);

// Create Author
// POST api/v1/authors
// POST api/v1/authors?search=xxxxxxxxxxxxxx
router.post("/", createAuthorValidateMiddleWare, createAuthor);

// Update Author
// PATCH api/v1/authors
// PATCH api/v1/authors/:id
router.patch("/:id",updateAuthorValidateMiddleWare ,updateAuthorById);

// Delete Author
// DELETE api/v1/authors
// DELETE api/v1/authors/:id
router.delete("/:id",deleteAuthorValidateMiddleWare ,deleteAuthorById);

module.exports = router;
