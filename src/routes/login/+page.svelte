<script lang="ts">
	import { goto } from '$app/navigation';
	import { user } from '$lib/stores/user';

	let email = '';
	let password = '';
	let error = '';
	let isSubmitting = false;

	async function handleSubmit() {
		if (isSubmitting) return;

		error = '';
		isSubmitting = true;

		try {
			const response = await fetch('/api/auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ email, password })
			});

			const data = await response.json();

			if (response.ok) {
				// 로그인 성공 시 사용자 정보 저장
				user.set(data.user); // 서버에서 user 정보를 반환해야 함
				goto('/');
				// 로그인 성공 시 리디렉션
				const redirectTo = '/';
				// window.location.reload(); // 헤더 업데이트를 위해
				goto(redirectTo);
			} else {
				error = data.error || '로그인에 실패했습니다';
			}
		} catch (err) {
			error = '네트워크 오류가 발생했습니다';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<svelte:head>
	<title>로그인 - 게시판</title>
</svelte:head>

<div class="max-w-md mx-auto">
	<div class="bg-white rounded-lg shadow-md p-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-6 text-center">로그인</h1>

		{#if error}
			<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
				{error}
			</div>
		{/if}

		<form on:submit|preventDefault={handleSubmit} class="space-y-6">
			<div>
				<label for="email" class="block text-sm font-medium text-gray-700 mb-2"> 이메일 </label>
				<input
					id="email"
					type="email"
					bind:value={email}
					required
					disabled={isSubmitting}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
				/>
			</div>

			<div>
				<label for="password" class="block text-sm font-medium text-gray-700 mb-2">
					비밀번호
				</label>
				<input
					id="password"
					type="password"
					bind:value={password}
					required
					disabled={isSubmitting}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
				/>
			</div>

			<button
				type="submit"
				disabled={isSubmitting}
				class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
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
				<span>{isSubmitting ? '로그인 중...' : '로그인'}</span>
			</button>
		</form>

		<div class="mt-6 text-center">
			<p class="text-gray-600">
				계정이 없으신가요?
				<a href="/register" class="text-blue-600 hover:text-blue-700 font-medium"> 회원가입 </a>
			</p>
		</div>
	</div>
</div>
