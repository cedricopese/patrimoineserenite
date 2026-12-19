<script>
	import { editor } from '$lib/edit/editor.svelte.js';
	import EditableText from './EditableText.svelte';

	let { site } = $props();
	const currentSite = $derived(editor.active && editor.site ? editor.site : site);
	const identity = $derived(currentSite.identity || {});

	function updateIdentity(key, value) {
		if (editor.active && editor.site) editor.site.identity[key] = value;
	}
</script>

<footer class="ps-footer">
	<div class="ps-footer-inner">
		<a
			class="ps-footer-logo"
			href="/"
			onclick={(event) => {
				if (editor.active) event.preventDefault();
			}}
		>
			{#if editor.active}
				<EditableText
					as="span"
					value={identity.logo_line1}
					placeholder="Patrimoine"
					oninput={(v) => updateIdentity('logo_line1', v)}
				/><br />
				<EditableText
					as="span"
					value={identity.logo_line2}
					placeholder="& Sérénité"
					oninput={(v) => updateIdentity('logo_line2', v)}
				/>
			{:else}
				<span>{identity.logo_line1}</span><br /><span>{identity.logo_line2}</span>
			{/if}
		</a>

		<p class="ps-footer-baseline">
			{#if editor.active}
				<EditableText
					as="span"
					value={identity.footer_baseline}
					placeholder="Expertise, Transparence et Confidentialité"
					oninput={(v) => updateIdentity('footer_baseline', v)}
				/>
			{:else}
				{identity.footer_baseline}
			{/if}
		</p>

		<p class="ps-footer-copy">
			{#if editor.active}
				<EditableText
					as="span"
					value={identity.footer_copyright}
					placeholder="© 2024 Patrimoine & Sérénité"
					oninput={(v) => updateIdentity('footer_copyright', v)}
				/>
				{#if identity.footer_mentions_label}
					<span class="ps-footer-slash"> / </span>
					<a
						href={identity.footer_mentions_href || '/mentions-legales'}
						onclick={(event) => {
							if (editor.active) event.preventDefault();
						}}
					>
						<EditableText
							as="span"
							value={identity.footer_mentions_label}
							placeholder="Mentions légales"
							oninput={(v) => updateIdentity('footer_mentions_label', v)}
						/>
					</a>
				{/if}
			{:else}
				{identity.footer_copyright}
				{#if identity.footer_mentions_label}
					<span class="ps-footer-slash"> / </span>
					<a href={identity.footer_mentions_href || '/mentions-legales'}>{identity.footer_mentions_label}</a>
				{/if}
			{/if}
		</p>

		<p class="ps-footer-legal">
			{#if editor.active}
				<EditableText
					as="span"
					value={identity.footer_legal_1}
					placeholder="Hébergeur"
					oninput={(v) => updateIdentity('footer_legal_1', v)}
				/>
			{:else}
				{identity.footer_legal_1}
			{/if}
		</p>
		<p class="ps-footer-legal">
			{#if editor.active}
				<EditableText
					as="span"
					value={identity.footer_legal_2}
					placeholder="Directeur de la publication"
					oninput={(v) => updateIdentity('footer_legal_2', v)}
				/>
			{:else}
				{identity.footer_legal_2}
			{/if}
		</p>

		{#if identity.footer_credit_label}
			<div class="ps-footer-credit-wrap">
				<span class="ps-footer-rule" aria-hidden="true"></span>
				<a
					class="ps-footer-credit"
					href={identity.footer_credit_href || 'https://www.helloynicos.com'}
					target="_blank"
					rel="noopener noreferrer"
					onclick={(event) => {
						if (editor.active) event.preventDefault();
					}}
				>
					{#if editor.active}
						<EditableText
							as="span"
							value={identity.footer_credit_label}
							placeholder="helloynicos"
							oninput={(v) => updateIdentity('footer_credit_label', v)}
						/>
					{:else}
						{identity.footer_credit_label}
					{/if}
				</a>
			</div>
		{/if}
	</div>
</footer>
