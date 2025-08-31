import { writable } from 'svelte/store';

export const user = writable<{ id: number; username: string; email: string } | null>(null);
