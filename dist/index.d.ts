import { IRepository } from './repositories/IRepository';
import { Loan } from './models/Loan';
export declare class LoanRepository implements IRepository<Loan> {
    private loans;
    private nextId;
    getNextId(): number;
    findAll(): Loan[];
    findById(id: number): Loan | undefined;
    create(loan: Loan): Loan;
    update(id: number, updatedLoan: Partial<Loan>): Loan | undefined;
    delete(id: number): boolean;
}
//# sourceMappingURL=index.d.ts.map