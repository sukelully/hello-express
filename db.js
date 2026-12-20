// db.js
class Database {
    constructor() {
        this.authors = [
            { id: 1, name: 'Bryan' },
            { id: 2, name: 'Christian' },
            { id: 3, name: 'Jason' },
        ];
        this.books = [
            { id: 1, title: 'Harry Potter' },
            { id: 2, title: 'Airplane' },
            { id: 3, title: 'Lord of the Rings' },
        ];
    }

    async getAuthors() {
        return this.authors;
    }

    async getAuthorById(authorId) {
        return this.authors.find((author) => author.id === authorId);
    }

    async createAuthor(name) {
        const newAuthor = { id: this._newId(this.authors), name: name };
        this.authors.push(newAuthor);
        return newAuthor;
    }

    async getBookById(bookId) {
        return this.books.find((book) => book.id === bookId);
    }

    _newId(table) {
        const newId = Math.max(0, ...table.map((row) => row.id)) + 1;
        console.log(newId);
        return newId;
    }
}

module.exports = new Database();
