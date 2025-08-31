<script lang="ts">
	import { user } from '$lib/stores/user';
	import { goto } from '$app/navigation';

	// Use Svelte's reactive store syntax: $user is automatically available

	async function handleLogout() {
		try {
			await fetch('/api/auth/logout', { method: 'POST' });
			console.log('로그아웃 성공:', $user?.email);
			user.set(null);
			goto('/');
		} catch (error) {
			console.error('로그아웃 실패:', error);
		}
	}
</script>

<header class="bg-white shadow-sm border-b border-gray-200">
	<div class="container mx-auto px-4">
		<div class="flex justify-between items-center h-16">
			<div class="flex items-center space-x-8">
				<a href="/" class="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
					게시판
				</a>
				<nav class="hidden md:flex space-x-6">
					<a href="/posts" class="text-gray-600 hover:text-gray-900 transition-colors"> 게시글 </a>
				</nav>
			</div>

			<div class="flex items-center space-x-4">
				{#if $user}
					<span class="text-gray-700">안녕하세요, <strong>{$user.username}</strong>님!</span>
					<button
						on:click={handleLogout}
						class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
					>
						로그아웃
					</button>
				{:else}
					<a href="/login" class="text-gray-600 hover:text-gray-900 transition-colors"> 로그인 </a>
					<a
						href="/register"
						class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
					>
						회원가입
					</a>
				{/if}
			</div>
		</div>
	</div>
</header>
