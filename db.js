// db.js

const authors = [
    { id: 1, name: 'Bryan' },
    { id: 2, name: 'Christian' },
    { id: 3, name: 'Jason' },
];

const books = [
    { id: 1, title: 'Harry Potter' },
    { id: 2, title: 'Airplane' },
    { id: 3, title: 'Lord of the Rings' },
];

async function getAuthorById(authorId) {
    return authors.find((author) => author.id === authorId);
}

async function getBookById(bookId) {
    return books.find((book) => book.id === bookId);
}

module.exports = { getAuthorById, getBookById };
