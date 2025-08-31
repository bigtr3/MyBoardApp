<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import favicon from '$lib/assets/favicon.svg';
	import { user } from '$lib/stores/user';

	onMount(async () => {
		try {
			const response = await fetch('/api/auth/me');
			if (response.ok) {
				$user = await response.json();
			}
		} catch (error) {
			console.error('사용자 정보 조회 실패:', error);
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen bg-gray-100">
	<Header />

	<main class="container mx-auto px-4 py-8">
		<slot />
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}
</style>
