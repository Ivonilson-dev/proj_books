import { IRepository } from "./IRepository";
import { User } from "../models/User";
export declare class UserRepository implements IRepository<User> {
    private users;
    private nextId;
    findAll(): User[];
    findById(id: number): User | undefined;
    create(user: Omit<User, 'id'>): User;
    update(id: number, updateUser: Partial<User>): User | undefined;
    delete(id: number): boolean;
}
//# sourceMappingURL=UserRepository.d.ts.map