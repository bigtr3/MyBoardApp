<script lang="ts">
	import { goto } from '$app/navigation';
	import PostForm from '$lib/components/PostForm.svelte';
	import { JsonContains } from 'typeorm';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import type { Post } from '$lib/server/entities/Post';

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

	async function handleSubmit(event: CustomEvent<{ title: string; content: string }>) {
		const { title, content } = event.detail;
		const postId = $page.params.id;
		try {
			const response = await fetch(`/api/posts/${postId}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ title, content })
			});

			if (response.ok) {
				goto('/posts');
			} else {
				const errorData = await response.json();
				alert(errorData.error || '게시글 수정에 실패했습니다');
			}
		} catch (error) {
			alert('네트워크 오류가 발생했습니다');
		}
	}

	function handleCancel() {
		goto('/posts');
	}
</script>

<svelte:head>
	<title>{post?.title || '게시글'} - 수정하기</title>
</svelte:head>

<div class="max-w-2xl mx-auto">
	<h1 class="text-3xl fond-bold text-gray-900 mb-8">게시글 수정</h1>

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
		<div>
			<PostForm
				on:submit={handleSubmit}
				on:cancel={handleCancel}
				initialTitle={post.title}
				initialContent={post.content}
			/>
		</div>
	{/if}
</div>
