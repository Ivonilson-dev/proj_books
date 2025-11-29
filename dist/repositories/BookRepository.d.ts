import { IRepository } from "./IRepository";
import { Book } from "../models/Book";
export declare class BookRepository implements IRepository<Book> {
    private books;
    private nextId;
    findAll(): Book[];
    findById(id: number): Book | undefined;
    create(book: Omit<Book, 'id'>): Book;
    update(id: number, updatedBook: Partial<Book>): Book | undefined;
    delete(id: number): boolean;
}
//# sourceMappingURL=BookRepository.d.ts.map