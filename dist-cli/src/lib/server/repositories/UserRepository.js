"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const database_1 = require("../database");
const User_1 = require("../entities/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class UserRepository {
    repository = database_1.AppDataSource.getRepository(User_1.User);
    async createUser(username, email, password) {
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = this.repository.create({
            username,
            email,
            password: hashedPassword
        });
        return await this.repository.save(user);
    }
    async findByEmail(email) {
        return await this.repository.findOne({ where: { email } });
    }
    async findByUsername(username) {
        return await this.repository.findOne({ where: { username } });
    }
    async findById(id) {
        return await this.repository.findOne({ where: { id } });
    }
    async validatePassword(user, password) {
        return await bcryptjs_1.default.compare(password, user.password);
    }
}
exports.UserRepository = UserRepository;
