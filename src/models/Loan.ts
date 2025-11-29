import { Book } from "./Book";
import { User } from "./User";

export class Loan {
    public returnDate?: Date

    constructor(
        public readonly id: number,
        public book: Book,
        public user: User,
        public loanDate: Date = new Date(),
        public dueDate: Date = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 14 dias a partir de hoje
    ) {
        // Marcar o livro como indisponível
        this.book.isAvaliable = false
    }

    markAsReturned(): void {
        this.returnDate = new Date();
        this.book.isAvaliable = true
    }
}