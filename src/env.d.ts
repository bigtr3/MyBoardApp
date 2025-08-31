/// <reference types="@sveltejs/kit" />

declare module '$env/static/private' {
	export const JWT_SECRET: string;
}
