import { IRepository } from "./IRepository";
import { Book } from "../models/Book";

export class BookRepository implements IRepository<Book> {
    private books: Book[] = []
    private nextId = 1;

    findAll(): Book[] {
        return this.books
    }

    findById(id: number): Book | undefined {
        return this.books.find(book => book.id === id)
    }

    create(book: Omit<Book, 'id'>): Book {
        const newBook = new Book(this.nextId++, book.title, book.author, book.year, book.isAvaliable)
        this.books.push(newBook)
        return newBook
    }

    update(id: number, updatedBook: Partial<Book>): Book | undefined {
        const book = this.findById(id)
        if(book) {
            Object.assign(book, updatedBook)
            return book
        }
    }

    delete(id: number): boolean {
        const index = this.books.findIndex(book => book.id === id)
        if(index !== -1) {
            this.books.splice(index, 1)
            return true
        }
        return false
    }

}