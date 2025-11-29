"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
class Book {
    id;
    title;
    author;
    year;
    isAvaliable;
    constructor(id, title, author, year, isAvaliable = true) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
        this.isAvaliable = isAvaliable;
    }
}
exports.Book = Book;
//# sourceMappingURL=Book.js.map