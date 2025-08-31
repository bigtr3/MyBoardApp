<script lang="ts">
	import { formatDistanceToNow } from 'date-fns';
	import { ko } from 'date-fns/locale';
	import { goto } from '$app/navigation';
	import type { Post } from '$lib/server/entities/Post';

	export let post: Post;

	function handleClick() {
		goto(`/posts/${post.id}`);
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
<article
	class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
	on:click={handleClick}
	on:keydown={(e) => e.key === 'Enter' && handleClick()}
	tabindex="0"
	role="button"
>
	<div class="p-6">
		<h2 class="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
			{post.title}
		</h2>

		<p class="text-gray-600 mb-4 line-clamp-3">
			{post.content}
		</p>

		<div class="flex items-center justify-between text-sm text-gray-500">
			<div class="flex items-center space-x-2">
				<span class="font-medium">{post.author?.username || '알 수 없음'}</span>
			</div>

			<time>
				{formatDistanceToNow(new Date(post.createdAt), {
					addSuffix: true,
					locale: ko
				})}
			</time>
		</div>
	</div>
</article>

<style>
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.line-clamp-3 {
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>
