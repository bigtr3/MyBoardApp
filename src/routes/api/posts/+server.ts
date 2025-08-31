import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { initializeDatabase } from '$lib/server/database.js';
import { PostRepository } from '$lib/server/repositories/PostRepository.js';
import { getAuthUser } from '$lib/utils/auth.js';
import { postSchema } from '$lib/utils/validation.js';

export const GET: RequestHandler = async () => {
	try {
		await initializeDatabase();

		const postRepo = new PostRepository();
		const posts = await postRepo.findAllPosts();

		return json(posts);
	} catch (error) {
		console.error('게시글 조회 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};

export const POST: RequestHandler = async (event) => {
	try {
		await initializeDatabase();

		const user = getAuthUser(event);
		if (!user) {
			return json({ error: '로그인이 필요합니다' }, { status: 401 });
		}

		const data = await event.request.json();
		const result = postSchema.safeParse(data);

		if (!result.success) {
			return json({ error: result.error.issues }, { status: 400 });
		}

		const { title, content } = result.data;
		const postRepo = new PostRepository();

		const post = await postRepo.createPost(title, content, user.userId);

		return json(post, { status: 201 });
	} catch (error) {
		console.error('게시글 작성 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};
