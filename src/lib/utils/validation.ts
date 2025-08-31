import { z } from 'zod';

export const loginSchema = z.object({
	email: z.string().email('올바른 이메일을 입력해주세요'),
	password: z.string().min(6, '비밀번호는 6자 이상이어야 합니다')
});

export const registerSchema = z
	.object({
		username: z.string().min(3, '사용자명은 3자 이상이어야 합니다'),
		email: z.string().email('올바른 이메일을 입력해주세요'),
		password: z.string().min(6, '비밀번호는 6자 이상이어야 합니다'),
		confirmPassword: z.string()
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: '비밀번호가 일치하지 않습니다',
		path: ['confirmPassword']
	});

export const postSchema = z.object({
	title: z.string().min(1, '제목을 입력해주세요').max(100, '제목은 100자 이하여야 합니다'),
	content: z.string().min(1, '내용을 입력해주세요')
});
