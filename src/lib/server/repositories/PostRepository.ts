import { AppDataSource } from '../database';
import { Post } from '../entities/Post';

export class PostRepository {
	private repository = AppDataSource.getRepository(Post);

	async createPost(title: string, content: string, authorId: number): Promise<Post> {
		const post = this.repository.create({
			title,
			content,
			authorId
		});
		return await this.repository.save(post);
	}

	async findAllPosts(): Promise<Post[]> {
		return await this.repository.find({
			relations: ['author'],
			order: { createdAt: 'DESC' }
		});
	}

	async findPostById(id: number): Promise<Post | null> {
		return await this.repository.findOne({
			where: { id },
			relations: ['author']
		});
	}

	async updatePost(id: number, title: string, content: string): Promise<Post | null> {
		await this.repository.update(id, { title, content });
		return await this.findPostById(id);
	}

	async deletePost(id: number): Promise<void> {
		await this.repository.delete(id);
	}

	async findPostsByAuthor(authorId: number): Promise<Post[]> {
		return await this.repository.find({
			where: { authorId },
			relations: ['author'],
			order: { createdAt: 'DESC' }
		});
	}
}
