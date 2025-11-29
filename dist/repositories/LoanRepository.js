"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanRepository = void 0;
class LoanRepository {
    loans = [];
    nextId = 1;
    getNextId() {
        return this.nextId;
    }
    findAll() {
        return this.loans;
    }
    findById(id) {
        return this.loans.find(loan => loan.id === id);
    }
    create(loan) {
        this.loans.push(loan);
        this.nextId++;
        return loan;
    }
    update(id, updateLoan) {
        const loan = this.findById(id);
        if (loan) {
            Object.assign(loan, updateLoan);
            return loan;
        }
        return undefined;
    }
    delete(id) {
        const index = this.loans.findIndex(loan => loan.id === id);
        if (index != -1) {
            this.loans.splice(index, 1);
            return true;
        }
        return false;
    }
}
exports.LoanRepository = LoanRepository;
//# sourceMappingURL=LoanRepository.js.map