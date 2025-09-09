"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostRepository = void 0;
const database_1 = require("../database");
const Post_1 = require("../entities/Post");
class PostRepository {
    repository = database_1.AppDataSource.getRepository(Post_1.Post);
    async createPost(title, content, authorId) {
        const post = this.repository.create({
            title,
            content,
            authorId
        });
        return await this.repository.save(post);
    }
    async findAllPosts() {
        return await this.repository.find({
            relations: ['author'],
            order: { createdAt: 'DESC' }
        });
    }
    async findPostById(id) {
        return await this.repository.findOne({
            where: { id },
            relations: ['author']
        });
    }
    async updatePost(id, title, content) {
        await this.repository.update(id, { title, content });
        return await this.findPostById(id);
    }
    async deletePost(id) {
        await this.repository.delete(id);
    }
    async findPostsByAuthor(authorId) {
        return await this.repository.find({
            where: { authorId },
            relations: ['author'],
            order: { createdAt: 'DESC' }
        });
    }
}
exports.PostRepository = PostRepository;
