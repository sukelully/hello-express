const CustomNotFoundError = require('../errors/CustomNotFoundError');
const db = require('../../db');

class AuthorController {
    constructor() {
        this.db = db;
    }

    async getAuthorById(req, res) {
        const { authorId } = req.params;
        const author = await db.getAuthorById(Number(authorId));

        if (!author) {
            throw new CustomNotFoundError(`Author not found`);
        }

        res.send(`Author Name: ${author.name}`);
    }

    async getAuthors(req, res) {
        const authors = await db.getAuthors();

        if (!authors) {
            throw new CustomNotFoundError('Authors not found');
        }

        res.send(authors);
    }

    async createAuthor(req, res) {
        const authorName = req.body;
        console.log(authorName);
        const newAuthor = await db.createAuthor(authorName);

        res.send(newAuthor);
    }
}

module.exports = new AuthorController();
