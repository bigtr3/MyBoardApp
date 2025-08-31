import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { initializeDatabase } from '$lib/server/database.js';
import { UserRepository } from '$lib/server/repositories/UserRepository.js';
import { registerSchema } from '$lib/utils/validation.js';

export const POST: RequestHandler = async ({ request }) => {
	try {
		await initializeDatabase();

		const data = await request.json();
		const result = registerSchema.safeParse(data);

		if (!result.success) {
			return json({ error: result.error.issues }, { status: 400 });
		}

		const { username, email, password } = result.data;
		const userRepo = new UserRepository();

		// 기존 사용자 확인
		const existingUserByEmail = await userRepo.findByEmail(email);
		if (existingUserByEmail) {
			return json({ error: '이미 사용 중인 이메일입니다' }, { status: 409 });
		}

		const existingUserByUsername = await userRepo.findByUsername(username);
		if (existingUserByUsername) {
			return json({ error: '이미 사용 중인 사용자명입니다' }, { status: 409 });
		}

		// 새 사용자 생성
		const user = await userRepo.createUser(username, email, password);

		return json(
			{
				success: true,
				user: {
					id: user.id,
					username: user.username,
					email: user.email
				}
			},
			{ status: 201 }
		);
	} catch (error) {
		console.error('회원가입 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};
