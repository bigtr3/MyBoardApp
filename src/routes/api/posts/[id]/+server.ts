// 게시글 상세 조회
import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { initializeDatabase } from '$lib/server/database.js';
import { PostRepository } from '$lib/server/repositories/PostRepository.js';
import { getAuthUser } from '$lib/utils/auth';
import { postSchema } from '$lib/utils/validation.js';

export const GET: RequestHandler = async ({ params }) => {
	try {
		await initializeDatabase();

		const postId = parseInt(params.id);
		console.log(params.id);
		if (isNaN(postId)) {
			return json({ error: '잘못된 게시글 ID입니다.' }, { status: 400 });
		}

		const postRepo = new PostRepository();
		const post = await postRepo.findPostById(postId);

		if (!post) {
			return json({ error: '게시글을 찾을 수 없습니다' }, { status: 404 });
		}

		return json(post);
	} catch (error) {
		console.error('게시글 조회 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};

export const PUT: RequestHandler = async (event) => {
	try {
		await initializeDatabase();

		const user = getAuthUser(event);
		const postId = parseInt(event.params.id);

		if (isNaN(postId)) {
			return json({ error: '잘못된 게시글 ID입니다.' }, { status: 400 });
		}

		const postRepoEdit = new PostRepository();
		const postEdit = await postRepoEdit.findPostById(postId);

		if (!postEdit) {
			return json({ error: '게시글을 찾을 수 없습니다' }, { status: 404 });
		}

		if (!user) {
			return json({ error: '로그인이 필요합니다' }, { status: 401 });
		} else if (user.userId != postEdit.authorId) {
			return json({ error: '수정 권한이 없습니다.' }, { status: 402 });
		}

		const data = await event.request.json();
		const result = postSchema.safeParse(data);

		if (!result.success) {
			return json({ error: result.error.issues }, { status: 400 });
		}

		const { title, content } = result.data;

		const post = await postRepoEdit.updatePost(postId, title, content);

		return json(post, { status: 201 });
	} catch (error) {
		console.error('게시글 수정 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};

export const DELETE: RequestHandler = async ({ params }) => {
	try {
		await initializeDatabase();

		const postId = parseInt(params.id);
		console.log(params.id);
		if (isNaN(postId)) {
			return json({ error: '잘못된 게시글 ID입니다.' }, { status: 400 });
		}

		const postRepo = new PostRepository();
		await postRepo.deletePost(postId);

		return json({ success: '게시글 삭제에 성공했습니다' }, { status: 200 });
	} catch (error) {
		console.error('게시글 조회 오류:', error);
		return json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
	}
};
