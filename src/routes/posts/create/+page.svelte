<!-- 게시글 작성 -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import PostForm from '$lib/components/PostForm.svelte';
	import { JsonContains } from 'typeorm';

	async function handleSubmit(event: CustomEvent<{ title: string; content: string }>) {
		const { title, content } = event.detail;

		try {
			const response = await fetch('/api/posts', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ title, content })
			});

			if (response.ok) {
				goto('/posts');
			} else {
				const errorData = await response.json();
				alert(errorData.error || '게시글 작성에 실패했습니다');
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
	<title>글쓰기 - 게시판</title>
</svelte:head>
<div class="max-w-2xl mx-auto">
	<h1 class="text-3xl fond-bold text-gray-900 mb-8">새 게시글 작성</h1>

	<PostForm on:submit={handleSubmit} on:cancel={handleCancel} />
</div>
