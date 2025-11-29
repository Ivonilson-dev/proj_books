"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookRepository = void 0;
const Book_1 = require("../models/Book");
class BookRepository {
    books = [];
    nextId = 1;
    findAll() {
        return this.books;
    }
    findById(id) {
        return this.books.find(book => book.id === id);
    }
    create(book) {
        const newBook = new Book_1.Book(this.nextId++, book.title, book.author, book.year, book.isAvaliable);
        this.books.push(newBook);
        return newBook;
    }
    update(id, updatedBook) {
        const book = this.findById(id);
        if (book) {
            Object.assign(book, updatedBook);
            return book;
        }
    }
    delete(id) {
        const index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }
}
exports.BookRepository = BookRepository;
//# sourceMappingURL=BookRepository.js.map