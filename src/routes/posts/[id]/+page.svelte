<!-- 게시글 상세보기 -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import type { Post } from '$lib/server/entities/Post';
	import { page } from '$app/stores';
	import { user } from '$lib/stores/user';
	import { formatDistanceToNow } from 'date-fns';
	import { ko } from 'date-fns/locale';

	let post: Post | null = null;
	let loading = true;
	let error = '';

	onMount(async () => {
		const postId = $page.params.id;

		try {
			const response = await fetch(`/api/posts/${postId}`);
			if (response.ok) {
				post = await response.json();
			} else {
				error = '게시글을 불러오는데 실패했습니다';
			}
		} catch (err) {
			error = '네트워크 오류가 발생했습니다';
		} finally {
			loading = false;
		}
	});

	async function handleDelete() {
		const postId = $page.params.id;

		let answer = confirm('정말 삭제하시겠습니까?');
		if (answer) {
			try {
				await fetch(`/api/posts/${postId}`, { method: 'DELETE' });
				console.log('삭제 성공:', $user?.email);
				user.set(null);
				goto('/posts');
			} catch (error) {
				console.error('삭제 실패:', error);
			}
		} else {
		}
	}
</script>

<svelte:head>
	<title>{post?.title || '게시글'} - 게시판</title>
</svelte:head>

<div class="max-w-2xl mx-auto">
	<div class="flex justify-between items-center mb-8">
		<h1 class="text-3xl fond-bold text-gray-900 mb-8">{post?.title || '게시글'} - 게시판</h1>
		<button
			on:click={() => goto('/posts')}
			class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
		>
			← 목록으로 돌아가기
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
	{:else if post}
		<article class="bg-white rounded-lg shadow-md transition-shadow border border-gray-200">
			<div class="p-8">
				<header class="mb-6">
					<h1 class="text-3xl font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h1>
					<div
						class="flex items-center justify-between text-sm text-gray-500 border-b border-gray-200 pb-4"
					>
						<div class="flex items-center space-x-2">
							<span class="font-medium text-gray-700">{post.author?.username || '알 수 없음'}</span>

							<time>
								{formatDistanceToNow(new Date(post.createdAt), {
									addSuffix: true,
									locale: ko
								})}
							</time>
						</div>

						{#if $user && $user.id === post.authorId}
							<div class="flex space-x-2">
								<button
									on:click={() => goto(`/posts/${post!.id}/edit`)}
									class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
								>
									수정</button
								>
								<button
									on:click={handleDelete}
									class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
								>
									삭제</button
								>
							</div>
						{/if}
					</div>
				</header>

				<div class="prose max-w-none">
					<div class="whitespace-pre-wrap text-gray-800 leading-relaxed">
						{post.content}
					</div>
				</div>
			</div>
		</article>
	{/if}
</div>
