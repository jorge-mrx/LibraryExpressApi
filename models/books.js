import { getHighestId } from "../helpers/helperFunctions.js"

let bookshelf = []

let b1 = { id: 1, name: "Catcher in the rye", autor: "J. D. Salinger", year: 1951 }
let b2 = {id: 2, name: "Harry Potter", autor: "J. K. Rowling", year: 1999 }
let b3 = {id: 3, name: "Lord of the rings", autor: "J.R.R Tolkien", year: 1937 }
let b4 = {id: 4, name: "Don Quixote", autor: "Miguel de Cervantes", year: 1605 }
let b5 = {id: 5, name: "Moby Dick", autor: "Charles Dickens", year: 1859 }
let b6 = {id: 6, name: "And then there were none", autor: "Agata Christie", year: 1939 }
let b7 = {id: 7, name: "The Da Vinci code", autor: "Dan Brown", year: 2003 }
let b8 = {id: 8, name: "Antoine de Saint-Exupéry", autor: "The little prince", year: 1943 }
let b9 = {id: 9, name: "To kill a mockingbird", autor: "Harper lee", year: 1960 }
let b10 = {id: 10, name: "A tale of two cities", autor: "Charles Dickens", year: 1859 }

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

export function updateBook(id, name, autor, year) {
    let bookArrayIndex
    if (id) { 
        let book = getBookById(id);
        if (name) { book.name = name }
        if (autor) { book.autor = autor }
        if (year) { book.year = year }
        bookArrayIndex = bookshelf.findIndex(book => book.id == id);
        bookshelf[bookArrayIndex] = book;
        return book;
    } else { return 'You must provide an id' }
}
 
export function deleteBook(id) {
    if (id) {
        const bookArrayIndex = bookshelf.findIndex(book => book.id == id);
        delete bookshelf[bookArrayIndex];
        bookshelf = bookshelf.filter(function( element ){
            return element !== undefined
        });
        return 'book deleted'
    } return 'you must provide an id'

}
