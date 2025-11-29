"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loan = void 0;
class Loan {
    id;
    book;
    user;
    loanDate;
    dueDate;
    returnDate;
    constructor(id, book, user, loanDate = new Date(), dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 14 dias a partir de hoje
    ) {
        this.id = id;
        this.book = book;
        this.user = user;
        this.loanDate = loanDate;
        this.dueDate = dueDate;
        // Marcar o livro como indisponível
        this.book.isAvaliable = false;
    }
    markAsReturned() {
        this.returnDate = new Date();
        this.book.isAvaliable = true;
    }
}
exports.Loan = Loan;
//# sourceMappingURL=Loan.js.map