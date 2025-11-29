import { Book } from "./Book";
import { User } from "./User";
export declare class Loan {
    readonly id: number;
    book: Book;
    user: User;
    loanDate: Date;
    dueDate: Date;
    returnDate?: Date;
    constructor(id: number, book: Book, user: User, loanDate?: Date, dueDate?: Date);
    markAsReturned(): void;
}
//# sourceMappingURL=Loan.d.ts.map