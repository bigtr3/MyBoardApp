import { DataSource } from 'typeorm';
import { User } from './entities/User.js';
import { Post } from './entities/Post.js';
import 'reflect-metadata';

export const AppDataSource = new DataSource({
	type: 'sqlite',
	database: 'database.sqlite',
	synchronize: true,
	logging: false,
	entities: [User, Post],
	migrations: [],
	subscribers: []
});

export async function initializeDatabase() {
	try {
		if (!AppDataSource.isInitialized) {
			await AppDataSource.initialize();
			console.log('데이터베이스 연결 성공');
		}
	} catch (error) {
		console.error('데이터베이스 연결 실패:', error);
		throw error;
	}
}
