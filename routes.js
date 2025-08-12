import { getBooks, getBookById, createBook, updateBook, deleteBook } from './models/books.js';
import { createBookValidator } from './middleware/validations.js';

export const routeHandlers = (app) => {
    app.get("/api/getBooks", (req, res) => {
        res.status(200)
        res.json(getBooks());
    })

    app.get("/api/getBooksById/:bookId", (req, res) => {
        const book = getBooksById(req.params.bookId);
        res.json(book);
    })

    app.post("/api/createBook", createBookValidator, (req, res) => {
        const { name, autor, year } = req.body;
        const book = createBook(name, autor, year);
        res.json(book);
    })

    app.put("/api/updateBook", (req, res) => {
        const { id, name, autor, year } = req.body;
        const book = updateBook(id, name, autor, year);
        res.json(book);
    })

    app.delete("/api/deleteBook", (req, res) => {
        const id = req.body;
        deleteBook(id);
        res.json('Book deleted');
    })
}
