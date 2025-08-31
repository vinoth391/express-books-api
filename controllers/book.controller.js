const { BOOKS } = require("../models/book")

exports.getAllBooks = function (req, res) {
     res.json(BOOKS);
}

exports.getBookById = function(req, res) {
    const bookId = parseInt(req.params.id);
    const book = BOOKS.find(b => b.id === bookId);

    if (!book) return res.status(404).json({ error: 'Book not found' });

    res.json(book);
}

exports.createBook = function(req,res) {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ error: 'Title and Author are required' });
    }

    const newBook = {
        id: BOOKS.length + 1,
        title,
        author
    };

    BOOKS.push(newBook);
    res.status(201).json(newBook);
}

exports.deleteBooks = function(req, res){
     const bookId = parseInt(req.params.id);
    const indexToDelete = BOOKS.findIndex(b => b.id === bookId);

    if (indexToDelete === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }

    BOOKS.splice(indexToDelete, 1);
    res.json({ message: 'Book deleted successfully' });
}