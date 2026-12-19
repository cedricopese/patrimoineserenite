<script>
	import { editor, touch } from '$lib/edit/editor.svelte.js';

	let {
		value = $bindable(''),
		as: Tag = 'p',
		class: className = '',
		placeholder = 'Texte',
		multiline = false,
		oninput = null
	} = $props();

	// Panneau de réglages ouvert : rendu normal du site (pas de contenu éditable,
	// pas de guides, animations actives pour l'aperçu).
	const editable = $derived(Boolean(editor.active && !editor.settingsOpen));

	function readText(node) {
		if (multiline) {
			return String(node.innerText ?? '')
				.replace(/\u00a0/g, ' ')
				.replace(/\r/g, '')
				.replace(/\n$/, '');
		}
		return node.textContent ?? '';
	}

	function attach(node, initial) {
		node.textContent = initial ?? '';
		return {
			update(next) {
				if (document.activeElement !== node && readText(node) !== String(next ?? '')) {
					node.textContent = next ?? '';
				}
			}
		};
	}

	function handleInput(event) {
		const next = readText(event.currentTarget);
		if (oninput) oninput(next);
		else value = next;
		touch();
	}

	function handleKeydown(event) {
		if (!multiline && event.key === 'Enter') {
			event.preventDefault();
			event.currentTarget.blur();
		}
		if (event.key === 'Escape') {
			event.currentTarget.blur();
		}
	}

	function handlePaste(event) {
		// Collage en texte brut uniquement (pas de HTML hérité).
		event.preventDefault();
		const text = (event.clipboardData?.getData('text/plain') || '').replace(/\r/g, '');
		const clean = multiline ? text : text.replace(/\n+/g, ' ');
		document.execCommand('insertText', false, clean);
	}
</script>

{#if editable}
	{#if Tag === 'h1'}
		<h1
			class="{className} ps-editable"
			contenteditable="true"
			role="textbox"
			tabindex="0"
			data-ps-editable
			data-placeholder={placeholder}
			use:attach={value}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onpaste={handlePaste}
		></h1>
	{:else if Tag === 'h2'}
		<h2
			class="{className} ps-editable"
			contenteditable="true"
			role="textbox"
			tabindex="0"
			data-ps-editable
			data-placeholder={placeholder}
			use:attach={value}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onpaste={handlePaste}
		></h2>
	{:else if Tag === 'h3'}
		<h3
			class="{className} ps-editable"
			contenteditable="true"
			role="textbox"
			tabindex="0"
			data-ps-editable
			data-placeholder={placeholder}
			use:attach={value}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onpaste={handlePaste}
		></h3>
	{:else if Tag === 'span'}
		<span
			class="{className} ps-editable"
			contenteditable="true"
			role="textbox"
			tabindex="0"
			data-ps-editable
			data-placeholder={placeholder}
			use:attach={value}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onpaste={handlePaste}
		></span>
	{:else}
		<p
			class="{className} ps-editable"
			contenteditable="true"
			role="textbox"
			tabindex="0"
			data-ps-editable
			data-placeholder={placeholder}
			use:attach={value}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onpaste={handlePaste}
		></p>
	{/if}
{:else}
	<svelte:element this={Tag} class={className}>{value}</svelte:element>
{/if}
