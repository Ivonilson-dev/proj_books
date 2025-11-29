import { IRepository } from "./IRepository";
import { Loan } from "../models/Loan";
export declare class LoanRepository implements IRepository<Loan> {
    private loans;
    private nextId;
    getNextId(): number;
    findAll(): Loan[];
    findById(id: number): Loan | undefined;
    create(loan: Loan): Loan;
    update(id: number, updateLoan: Partial<Loan>): Loan | undefined;
    delete(id: number): boolean;
}
//# sourceMappingURL=LoanRepository.d.ts.map