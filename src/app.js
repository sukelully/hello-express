const path = require('node:path');
const express = require('express');
const authorRouter = require('./routes/authorRouter');
const bookRouter = require('./routes/bookRouter');
const indexRouter = require('./routes/indexRouter');

const app = express();
// eslint-disable-next-line
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use('/authors', authorRouter);
app.use('/books', bookRouter);
app.use('/', indexRouter);

app.get('/', (req, res) => {
    res.render('index', { message: 'EJS rocks!' });
});

// Middleware
// eslint-disable-next-line
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.statusCode || 500).send(err.message);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`My first Express app - listening on port ${PORT}!`);
});
