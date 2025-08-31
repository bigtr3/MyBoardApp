<!-- 게시글 목록 -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import PostCard from '$lib/components/PostCard.svelte';
	import { onMount } from 'svelte';
	import type { Post } from '$lib/server/entities/Post';

	let posts: Post[] = [];
	let loading = true;
	let error = '';

	onMount(async () => {
		try {
			const response = await fetch('/api/posts');
			if (response.ok) {
				posts = await response.json();
			} else {
				error = '게시글을 불러오는데 실패했습니다';
			}
		} catch (err) {
			error = '네트워크 오류가 발생했습니다';
		} finally {
			loading = false;
		}
	});

	function handleCreatePost() {
		goto('/posts/create');
	}
</script>

<svelte:head>
	<title>목록 - 게시판</title>
</svelte:head>
<div class="max-w-2xl mx-auto">
	<div class="flex justify-between items-center mb-8">
		<h1 class="text-3xl fond-bold text-gray-900 mb-8">게시판</h1>
		<button
			on:click={handleCreatePost}
			class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
		>
			글 작성
		</button>
	</div>

	{#if loading}
		<div class="text-center py-8">
			<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
			<p class="mt-2 text-gray-600">게시글을 불러오는 중...</p>
		</div>
	{:else if error}
		<div>
			{error}
		</div>
	{:else if posts.length === 0}
		<div>
			<p>아직 게시글이 없습니다.</p>
			<button
				on:click={handleCreatePost}
				class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
				>첫 번째 글 작성하기</button
			>
		</div>
	{:else}
		<div>
			{#each posts as post (post.id)}
				<PostCard {post} />
			{/each}
		</div>
	{/if}
</div>
