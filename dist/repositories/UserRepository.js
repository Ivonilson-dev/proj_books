"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const User_1 = require("../models/User");
class UserRepository {
    users = [];
    nextId = 1;
    findAll() {
        return this.users;
    }
    findById(id) {
        return this.users.find(user => user.id === id);
    }
    create(user) {
        const newUser = new User_1.User(this.nextId++, user.name, user.email);
        this.users.push(newUser);
        return newUser;
    }
    update(id, updateUser) {
        const user = this.findById(id);
        if (user) {
            Object.assign(user, updateUser);
            return user;
        }
        return undefined;
    }
    delete(id) {
        const index = this.users.findIndex(user => user.id === id);
        if (index !== -1) {
            return true;
        }
        return false;
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=UserRepository.js.map