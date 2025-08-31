import jwt from 'jsonwebtoken';
import type { RequestEvent } from '@sveltejs/kit';

// const JWT_SECRET = 'qV0sz16STguF35B/MR0Rf9p8lu+N01DivhKVyKIgGes=';
import { JWT_SECRET } from '$env/static/private';

export interface TokenPayload {
	userId: number;
	username: string;
}

export function generateToken(payload: TokenPayload): string {
	const secret = JWT_SECRET;
	if (!secret) throw new Error('JWT_SECRET 환경변수가 설정되어 있지 않습니다.');
	return jwt.sign(payload, secret, { expiresIn: '1h' });
}

export function verifyToken(token: string): TokenPayload | null {
	try {
		return jwt.verify(token, JWT_SECRET) as TokenPayload;
	} catch {
		return null;
	}
}

export function getAuthUser(event: RequestEvent): TokenPayload | null {
	const token = event.cookies.get('auth-token');
	if (!token) return null;
	return verifyToken(token);
}
