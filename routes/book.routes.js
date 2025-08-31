const express = require('express');
const controller = require("../controllers/book.controller")
const router = express.Router();


// ✅ Get all books
router.get("/", controller.getAllBooks);

// ✅ Get single book by ID
router.get('/:id', controller.getBookById);

// ✅ Create a new book
router.post('/', controller.createBook);

// ✅ Delete a book by ID
router.delete('/:id', controller.deleteBooks);

module.exports = router;
