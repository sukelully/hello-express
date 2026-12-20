const db = require('../../db');
const CustomNotFoundError = require('../errors/CustomNotFoundError');

class BookController {
    constructor() {}

    async getBookById(req, res) {
        const { bookId } = req.params;

        const book = await db.getBookById(Number(bookId));

        if (!book) {
            throw new CustomNotFoundError('Book not found');
        }

        res.send(`Book title: ${book.title}`);
    }

    async getBooks(req, res) {
        const books = await db.getBooks();

        if (!books) {
            throw new CustomNotFoundError('Books not found');
        }

        res.send(books);
    }

    async createBook(req, res) {
        const { bookTitle } = req.body;
        const newBook = await db.createBook(bookTitle);

        res.send(newBook);
    }
}

module.exports = new BookController();
