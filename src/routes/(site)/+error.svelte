<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { t } from '$lib/i18n.js';

	onMount(() => {
		document.documentElement.classList.remove('ps-intro-pending', 'ps-intro-running');
		delete document.documentElement.dataset.psAnimating;
		document.documentElement.dataset.psEntered = '1';
		document.querySelector('.ps-site')?.classList.add('no-hero');
	});

	const locale = $derived(page.data?.locale || 'fr');
</script>

<svelte:head>
	<title>Page introuvable - Patrimoine & Sérénité</title>
	<meta name="robots" content="noindex,nofollow" />
</svelte:head>

<section class="ps-row ps-404">
	<div class="ps-text-cell tone-blue align-center ps-404-inner">
		<div class="ps-section-head">
			<span class="ps-separator" aria-hidden="true"></span>
			<h1 class="ps-404-title">{t('error.notfound.title', locale)}</h1>
			<span class="ps-separator" aria-hidden="true"></span>
		</div>
		<p>{t('error.notfound.text', locale)}</p>
		{#if page.status}<p class="ps-404-code">Erreur {page.status}</p>{/if}
		<p>
			<a class="ps-btn" href="/">{t('error.notfound.back', locale)}</a>
		</p>
	</div>
</section>
