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

    // Authors

    async getAuthors() {
        return this.authors;
    }

    async getAuthorById(authorId) {
        return this.authors.find((author) => author.id === authorId);
    }

    async createAuthor(authorName) {
        const newAuthor = { id: this._newId(this.authors), name: authorName };
        this.authors.push(newAuthor);
        return newAuthor;
    }

    // Books
    async getBooks() {
        return this.books;
    }

    async getBookById(bookId) {
        return this.books.find((book) => book.id === bookId);
    }

    async createBook(bookTitle) {
        const newBook = { id: this._newId(this.books), title: bookTitle };
        this.books.push(newBook);
        return newBook;
    }

    _newId(table) {
        const newId = Math.max(0, ...table.map((row) => row.id)) + 1;
        console.log(newId);
        return newId;
    }
}

module.exports = new Database();
