import { getHighestId } from "../helpers/helperFunctions.js"

let bookshelf = []

const b1 = { id: 1, name: "Catcher in the rye", autor: "J. D. Salinger", year: 1951 }
const b2 = {id: 2, name: "Harry Potter", autor: "J. K. Rowling", year: 1999 }
const b3 = {id: 3, name: "Lord of the rings", autor: "J.R.R Tolkien", year: 1937 }
const b4 = {id: 4, name: "Don Quixote", autor: "Miguel de Cervantes", year: 1605 }
const b5 = {id: 5, name: "Moby Dick", autor: "Charles Dickens", year: 1859 }
const b6 = {id: 6, name: "And then there were none", autor: "Agata Christie", year: 1939 }
const b7 = {id: 7, name: "The Da Vinci code", autor: "Dan Brown", year: 2003 }
const b8 = {id: 8, name: "Antoine de Saint-Exupéry", autor: "The little prince", year: 1943 }
const b9 = {id: 9, name: "To kill a mockingbird", autor: "Harper lee", year: 1960 }
const b10 = {id: 10, name: "A tale of two cities", autor: "Charles Dickens", year: 1859 }

bookshelf = [b1,b2,b3,b4,b5,b6,b7,b8,b9,b10]

export function getBooks() {
    return bookshelf;
}

export function getBookById(id) {
    let book = bookshelf.find(book => book.id == id);
    book ? book : book="book not found"
    return book;
}

export function createBook(name, autor, year) {
    if (name && autor && year) {
        const id = getHighestId(bookshelf) + 1;
        const book = {id, name, autor, year}
        bookshelf.push(book);
        return book;
    } else { return 'error' }
}