import { IRepository } from "./IRepository";
import { User } from "../models/User";

export class UserRepository implements IRepository<User> {
    private users: User[] = []
    private nextId = 1

    findAll(): User[] {
        return this.users
    }

    findById(id: number): User | undefined {
        return this.users.find(user => user.id === id)
    }

    create(user: Omit<User, 'id'>): User {
        const newUser = new User(this.nextId++, user.name, user.email)
        this.users.push(newUser)
        return newUser
    }

    update(id: number, updateUser: Partial<User>): User | undefined {
        const user = this.findById(id)
        if(user) {
            Object.assign(user, updateUser)
            return user
        }
        return undefined
    }

    delete(id: number): boolean {
        const index = this.users.findIndex(user => user.id === id)
        if(index !== -1) {
            return true
        }
        return false
    }
}