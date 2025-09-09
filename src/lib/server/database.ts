import { DataSource } from 'typeorm';
import { User } from './entities/User.js';
import { Post } from './entities/Post.js';
import 'reflect-metadata';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// ESM에서 __dirname을 사용하기 위한 설정
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const AppDataSource = new DataSource({
	type: 'sqlite',
	database: 'database.sqlite',
	synchronize: false,
	logging: false,
	entities: [User, Post],
	// CLI를 위해 컴파일된 마이그레이션 파일을 참조합니다.
	// 개발 환경에서는 이 경로가 정확히 일치하지 않을 수 있으나,
	// 마이그레이션은 CLI를 통해서만 실행되므로 문제가 없습니다.
	migrations: [__dirname + '/../../../src/migrations/*.js'],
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
