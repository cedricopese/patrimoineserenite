<script>
	import { editor, openMedia, touch } from '$lib/edit/editor.svelte.js';
	import { mediaUrl } from '$lib/utils.js';

	let {
		image = $bindable(),
		class: className = '',
		imgClass = '',
		style = '',
		loading = 'lazy',
		width = null,
		height = null,
		altFallback = ''
	} = $props();

	function replace() {
		openMedia((item) => {
			const url = mediaUrl(item);
			if (!url) return;
			image.src = url;
			if (item.alt) image.alt = item.alt;
			touch();
		});
	}
</script>

<span class="ps-image-wrap {className}">
	{#if editor.active}
		<span class="ps-image-edit">
			<img
				src={image?.src || ''}
				alt={image?.alt || altFallback || ''}
				class={imgClass}
				{style}
				{loading}
				{width}
				{height}
				decoding="async"
			/>
			<button type="button" class="ps-image-replace" onclick={replace}>Remplacer l'image</button>
		</span>
	{:else}
		<img
			src={image?.src || ''}
			alt={image?.alt || altFallback || ''}
			class={imgClass}
			{style}
			{loading}
			{width}
			{height}
			decoding="async"
		/>
	{/if}
</span>
