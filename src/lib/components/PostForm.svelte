<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher<{
		submit: { title: string; content: string };
		cancel: void;
	}>();

	export let initialTitle = '';
	export let initialContent = '';

	let title = initialTitle;
	let content = initialContent;
	let isSubmitting = false;
	let errors: { title?: string; content?: string } = {};

	function validateForm() {
		errors = {};

		if (!title.trim()) {
			errors.title = '제목을 입력해주세요';
		} else if (title.length > 100) {
			errors.title = '제목은 100자 이하여야 합니다';
		}

		if (!content.trim()) {
			errors.content = '내용을 입력해주세요';
		}

		return Object.keys(errors).length === 0;
	}

	async function handleSubmit() {
		if (!validateForm() || isSubmitting) return;

		isSubmitting = true;

		try {
			dispatch('submit', { title: title.trim(), content: content.trim() });
		} finally {
			isSubmitting = false;
		}
	}

	function handleCancel() {
		dispatch('cancel');
	}
</script>

<form on:submit|preventDefault={handleSubmit} class="space-y-6">
	<div>
		<label for="title" class="block text-sm font-medium text-gray-700 mb-2"> 제목 </label>
		<input
			id="title"
			type="text"
			bind:value={title}
			placeholder="게시글 제목을 입력하세요"
			class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
			class:border-red-500={errors.title}
			disabled={isSubmitting}
		/>
		{#if errors.title}
			<p class="mt-1 text-sm text-red-600">{errors.title}</p>
		{/if}
	</div>

	<div>
		<label for="content" class="block text-sm font-medium text-gray-700 mb-2"> 내용 </label>
		<textarea
			id="content"
			bind:value={content}
			placeholder="게시글 내용을 입력하세요"
			rows="10"
			class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
			class:border-red-500={errors.content}
			disabled={isSubmitting}
		></textarea>
		{#if errors.content}
			<p class="mt-1 text-sm text-red-600">{errors.content}</p>
		{/if}
	</div>

	<div class="flex justify-end space-x-3">
		<button
			type="button"
			on:click={handleCancel}
			disabled={isSubmitting}
			class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
		>
			취소
		</button>

		<button
			type="submit"
			disabled={isSubmitting}
			class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
		>
			{#if isSubmitting}
				<svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
					<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
					></circle>
					<path
						class="opacity-75"
						fill="currentColor"
						d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
					></path>
				</svg>
			{/if}
			<span>{isSubmitting ? '저장 중...' : '저장'}</span>
		</button>
	</div>
</form>
