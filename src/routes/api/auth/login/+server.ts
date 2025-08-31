import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { initializeDatabase } from '$lib/server/database';
import { UserRepository } from '$lib/server/repositories/UserRepository';
import { generateToken } from '$lib/utils/auth';
import { loginSchema } from '$lib/utils/validation';

export const POST: RequestHandler = async ({ request, cookies }) => {
	try {
		await initializeDatabase();

		const data = await request.json();
		const result = loginSchema.safeParse(data);

		if (!result.success) {
			return json({ error: result.error.issues }, { status: 400 });
		}

		const { email, password } = result.data;
		const userRepo = new UserRepository();

		const user = await userRepo.findByEmail(email);
		if (!user || !(await userRepo.validatePassword(user, password))) {
			return json({ error: '이메일 또는 비밀번호가 올바르지 않습니다' }, { status: 401 });
		}

		const token = generateToken({ userId: user.id, username: user.username });

		cookies.set('auth-token', token, {
			path: '/',
			httpOnly: true,
			secure: false, // https에서는 true
			sameSite: 'strict',
			maxAge: 60 * 60 * 1 // 1시간
		});

		return json({
			success: true,
			user: { id: user.id, username: user.username, email: user.email }
		});
	} catch (error) {
		console.error('로그인 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};
