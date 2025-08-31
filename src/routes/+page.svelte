<script lang="ts">
	import { goto } from '$app/navigation';
	import { user } from '$lib/stores/user';
</script>

<svelte:head>
	<title>게시판 - 메인</title>
</svelte:head>

<div class="max-w-4xl mx-auto text-center">
	<div class="py-20">
		<h1 class="text-4xl font-bold text-gray-900 mb-6">환영합니다!</h1>
		<p class="text-xl text-gray-600 mb-8">SvelteKit + TypeORM + TypeScript로 만든 게시판입니다.</p>

		<div class="space-x-4">
			<button
				on:click={() => goto('/posts')}
				class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors"
			>
				게시글 보기
			</button>
			{#if !user}
				<button
					on:click={() => goto('/register')}
					class="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors"
				>
					회원가입
				</button>
			{/if}
		</div>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-8 py-16">
		<div class="bg-white p-6 rounded-lg shadow-md">
			<h3 class="text-lg font-semibold text-gray-900 mb-2">SvelteKit</h3>
			<p class="text-gray-600">현대적인 웹 프레임워크로 빠르고 효율적인 개발</p>
		</div>
		<div class="bg-white p-6 rounded-lg shadow-md">
			<h3 class="text-lg font-semibold text-gray-900 mb-2">TypeORM</h3>
			<p class="text-gray-600">강력한 ORM으로 데이터베이스 관리를 간편하게</p>
		</div>
		<div class="bg-white p-6 rounded-lg shadow-md">
			<h3 class="text-lg font-semibold text-gray-900 mb-2">TypeScript</h3>
			<p class="text-gray-600">타입 안정성으로 더 안전한 코드 작성</p>
		</div>
	</div>
</div>
