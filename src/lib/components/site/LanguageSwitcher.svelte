<script>
	import { browser } from '$app/environment';
	import { LOCALES, localeInfo, t } from '$lib/i18n.js';
	import { localeState, applyLocale } from '$lib/locale.svelte.js';

	let open = $state(false);
	let rootEl = $state(null);

	const current = $derived(localeInfo(localeState.code));
	const switchLabel = $derived(t('lang.switch', localeState.code));

	function select(code) {
		applyLocale(code);
		open = false;
	}

	function onPointerDown(event) {
		if (!open) return;
		if (rootEl && !rootEl.contains(event.target)) open = false;
	}

	function onKeyDown(event) {
		if (event.key === 'Escape') open = false;
	}

	$effect(() => {
		if (!browser || !open) return;
		window.addEventListener('pointerdown', onPointerDown, true);
		window.addEventListener('keydown', onKeyDown);
		return () => {
			window.removeEventListener('pointerdown', onPointerDown, true);
			window.removeEventListener('keydown', onKeyDown);
		};
	});
</script>

<div class="ps-lang" bind:this={rootEl} data-ps-intro-item>
	<button
		type="button"
		class="ps-lang-btn"
		aria-haspopup="menu"
		aria-expanded={open}
		aria-label={switchLabel}
		title={switchLabel}
		onclick={() => (open = !open)}
	>
		<img class="ps-lang-flag" src={current.flag} alt="" width="24" height="16" />
		<span class="ps-lang-code">{current.short}</span>
		<span class="ps-lang-chevron" class:is-open={open} aria-hidden="true"></span>
	</button>
	{#if open}
		<div class="ps-lang-menu" role="menu" aria-label={switchLabel}>
			{#each LOCALES as item (item.code)}
				<button
					type="button"
					role="menuitemradio"
					aria-checked={item.code === current.code}
					class="ps-lang-option"
					class:is-active={item.code === current.code}
					onclick={() => select(item.code)}
				>
					<img class="ps-lang-flag" src={item.flag} alt="" width="24" height="16" />
					<span class="ps-lang-option-label">{item.label}</span>
					<span class="ps-lang-option-code">{item.short}</span>
				</button>
			{/each}
		</div>
	{/if}
</div>
