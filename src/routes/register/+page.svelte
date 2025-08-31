<script lang="ts">
	import { goto } from '$app/navigation';

	let username = '';
	let email = '';
	let password = '';
	let confirmPassword = '';
	let error = '';
	let isSubmitting = false;
	let fieldErrors: Record<string, string> = {};

	async function handleSubmit() {
		if (isSubmitting) return;

		error = '';
		fieldErrors = {};
		isSubmitting = true;

		// 클라이언트 사이드 검증
		if (password !== confirmPassword) {
			fieldErrors.confirmPassword = '비밀번호가 일치하지 않습니다';
			isSubmitting = false;
			return;
		}

		try {
			const response = await fetch('/api/auth/register', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ username, email, password, confirmPassword })
			});

			const data = await response.json();

			if (response.ok) {
				alert('회원가입이 완료되었습니다. 로그인해주세요.');
				goto('/login');
			} else {
				if (Array.isArray(data.error)) {
					// Zod 검증 오류 처리
					data.error.forEach((err: any) => {
						fieldErrors[err.path[0]] = err.message;
					});
				} else {
					error = data.error || '회원가입에 실패했습니다';
				}
			}
		} catch (err) {
			error = '네트워크 오류가 발생했습니다';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<svelte:head>
	<title>회원가입 - 게시판</title>
</svelte:head>

<div class="max-w-md mx-auto">
	<div class="bg-white rounded-lg shadow-md p-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-6 text-center">회원가입</h1>

		{#if error}
			<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
				{error}
			</div>
		{/if}

		<form on:submit|preventDefault={handleSubmit} class="space-y-6">
			<div>
				<label for="username" class="block text-sm font-medium text-gray-700 mb-2">
					사용자명
				</label>
				<input
					id="username"
					type="text"
					bind:value={username}
					required
					disabled={isSubmitting}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
					class:border-red-500={fieldErrors.username}
				/>
				{#if fieldErrors.username}
					<p class="mt-1 text-sm text-red-600">{fieldErrors.username}</p>
				{/if}
			</div>

			<div>
				<label for="email" class="block text-sm font-medium text-gray-700 mb-2"> 이메일 </label>
				<input
					id="email"
					type="email"
					bind:value={email}
					required
					disabled={isSubmitting}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
					class:border-red-500={fieldErrors.email}
				/>
				{#if fieldErrors.email}
					<p class="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
				{/if}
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
					class:border-red-500={fieldErrors.password}
				/>
				{#if fieldErrors.password}
					<p class="mt-1 text-sm text-red-600">{fieldErrors.password}</p>
				{/if}
			</div>

			<div>
				<label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
					비밀번호 확인
				</label>
				<input
					id="confirmPassword"
					type="password"
					bind:value={confirmPassword}
					required
					disabled={isSubmitting}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
					class:border-red-500={fieldErrors.confirmPassword}
				/>
				{#if fieldErrors.confirmPassword}
					<p class="mt-1 text-sm text-red-600">{fieldErrors.confirmPassword}</p>
				{/if}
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
				<span>{isSubmitting ? '회원가입 중...' : '회원가입'}</span>
			</button>
		</form>

		<div class="mt-6 text-center">
			<p class="text-gray-600">
				이미 계정이 있으신가요?
				<a href="/login" class="text-blue-600 hover:text-blue-700 font-medium"> 로그인 </a>
			</p>
		</div>
	</div>
</div>
