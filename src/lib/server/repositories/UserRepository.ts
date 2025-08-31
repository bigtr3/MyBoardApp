import { AppDataSource } from '../database';
import { User } from '../entities/User';
import bcrypt from 'bcryptjs';

export class UserRepository {
	private repository = AppDataSource.getRepository(User);

	async createUser(username: string, email: string, password: string): Promise<User> {
		const hashedPassword = await bcrypt.hash(password, 10);

		const user = this.repository.create({
			username,
			email,
			password: hashedPassword
		});

		return await this.repository.save(user);
	}

	async findByEmail(email: string): Promise<User | null> {
		return await this.repository.findOne({ where: { email } });
	}

	async findByUsername(username: string): Promise<User | null> {
		return await this.repository.findOne({ where: { username } });
	}

	async findById(id: number): Promise<User | null> {
		return await this.repository.findOne({ where: { id } });
	}

	async validatePassword(user: User, password: string): Promise<boolean> {
		return await bcrypt.compare(password, user.password);
	}
}
