import { IRepository } from "./IRepository";
import { Loan } from "../models/Loan";

export class LoanRepository implements IRepository<Loan> {
    private loans: Loan[] = []
    private nextId = 1

    getNextId(): number {
        return this.nextId
    }

    findAll(): Loan[] {
        return this.loans
    }

    findById(id: number): Loan | undefined {
      return this.loans.find(loan => loan.id === id)
    }

    create(loan: Loan): Loan {
        this.loans.push(loan)
        this.nextId++
        return loan
    }

    update(id: number, updateLoan: Partial<Loan>): Loan | undefined {
        const loan = this.findById(id)
        if(loan) {
            Object.assign(loan, updateLoan)
            return loan
        }
        return undefined
    }

    delete(id: number): boolean {
        const index = this.loans.findIndex(loan => loan.id === id) 
        if(index != -1) {
            this.loans.splice(index, 1)
            return true
        }
        return false
    }
}