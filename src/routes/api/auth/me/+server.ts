import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { initializeDatabase } from '$lib/server/database.js';
import { UserRepository } from '$lib/server/repositories/UserRepository.js';
import { getAuthUser } from '$lib/utils/auth.js';

export const GET: RequestHandler = async ({ ...event }) => {
	try {
		const authUser = getAuthUser(event);
		if (!authUser) {
			return json({ error: '인증되지 않은 사용자입니다' }, { status: 401 });
		}

		await initializeDatabase();
		const userRepo = new UserRepository();
		const user = await userRepo.findById(authUser.userId);

		if (!user) {
			return json({ error: '사용자를 찾을 수 없습니다' }, { status: 404 });
		}

		return json({
			id: user.id,
			username: user.username,
			email: user.email
		});
	} catch (error) {
		console.error('사용자 정보 조회 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};
