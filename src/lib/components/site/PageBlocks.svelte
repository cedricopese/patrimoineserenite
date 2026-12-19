<script>
	import { editor, openMedia, touch } from '$lib/edit/editor.svelte.js';
	import { mediaUrl } from '$lib/utils.js';
	import EditableText from './EditableText.svelte';
	import EditableImage from './EditableImage.svelte';
	import ContactForm from './ContactForm.svelte';
	import ReservationForm from './ReservationForm.svelte';

	let { doc } = $props();

	const TONE_OPTIONS = [
		['white', 'Blanc'],
		['cream', 'Or / crème'],
		['blue', 'Bleu'],
		['grey', 'Gris clair']
	];

	function pickImage(callback) {
		openMedia((item) => {
			const url = mediaUrl(item);
			if (!url) return;
			callback({ src: url, alt: item.alt || '' });
			touch();
		});
	}

	function addParagraph(block) {
		if (!block.paragraphs) block.paragraphs = [];
		block.paragraphs.push('');
		touch();
	}

	function removeParagraph(block, index) {
		block.paragraphs.splice(index, 1);
		touch();
	}

	function addImage(block) {
		pickImage((image) => {
			if (!block.images) block.images = [];
			block.images.push(image);
		});
	}

	function replaceSingleImage(block) {
		pickImage((image) => {
			block.image = image;
		});
	}

	function removeImage(block, index) {
		block.images.splice(index, 1);
		touch();
	}

	function addFaqItem(block) {
		if (!block.items) block.items = [];
		block.items.push({ question: 'Nouvelle question ?', answer: 'Votre réponse.' });
		touch();
	}

	function removeFaqItem(block, index) {
		block.items.splice(index, 1);
		touch();
	}

	function addPart(block, type) {
		if (!block.parts) block.parts = [];
		if (type === 'list') block.parts.push({ type: 'list', items: ['Nouvel élément'] });
		else block.parts.push({ type: 'p', text: '' });
		touch();
	}

	function removePart(block, index) {
		block.parts.splice(index, 1);
		touch();
	}

	function movePart(block, index, direction) {
		const target = index + direction;
		if (target < 0 || target >= block.parts.length) return;
		const [item] = block.parts.splice(index, 1);
		block.parts.splice(target, 0, item);
		touch();
	}

	function addListItem(block) {
		if (!block.items) block.items = [];
		block.items.push('');
		touch();
	}

	function removeListItem(block, index) {
		block.items.splice(index, 1);
		touch();
	}

	function addFile(block) {
		if (!block.files) block.files = [];
		block.files.push({ label: 'Nouveau document', href: '/docs/' });
		touch();
	}

	function removeFile(block, index) {
		block.files.splice(index, 1);
		touch();
	}

	function addSubsection(block) {
		if (!block.subsections) block.subsections = [];
		block.subsections.push({ heading: 'Nouveau titre', paragraphs: ['Votre texte.'] });
		touch();
	}

	function removeSubsection(block, index) {
		block.subsections.splice(index, 1);
		touch();
	}

	function moveBlock(index, direction) {
		const target = index + direction;
		// Le bloc hero reste en tête de page (il porte l'en-tête visuel).
		if (target < 0 || target >= doc.blocks.length || target === 0 || index === 0) return;
		const [item] = doc.blocks.splice(index, 1);
		doc.blocks.splice(target, 0, item);
		touch();
	}

	function removeBlock(index) {
		if (index === 0) return;
		if (!confirm('Supprimer ce bloc ?')) return;
		doc.blocks.splice(index, 1);
		touch();
	}

	function addBlock(type) {
		const id = `${type}-${Date.now().toString(36)}`;
		const blocks = {
			section: () => ({
				id,
				type: 'section',
				heading: 'Nouveau titre',
				show_heading: true,
				show_separators: true,
				tone: 'white',
				align: 'center',
				media_side: 'none',
				image: null,
				cta: null,
				parts: [{ type: 'p', text: 'Votre texte.' }]
			}),
			columns: () => ({
				id,
				type: 'columns',
				tone: 'white',
				left: {
					heading: 'Titre de colonne',
					show_separators: true,
					align: 'center',
					parts: [{ type: 'p', text: 'Votre texte.' }]
				},
				right: {
					heading: 'Titre de colonne',
					show_separators: true,
					align: 'center',
					parts: [{ type: 'p', text: 'Votre texte.' }]
				}
			}),
			list: () => ({
				id,
				type: 'list',
				heading: 'Nouveau titre',
				tone: 'cream',
				show_separators: false,
				items: ['Nouvel élément'],
				files: [],
				note: ''
			}),
			profile: () => ({
				id,
				type: 'profile',
				heading: 'Nom du profil',
				role: 'Fonction',
				paragraphs: ['Votre texte.'],
				image: null,
				subsections: []
			}),
			faq: () => ({
				id,
				type: 'faq',
				heading: 'Questions fréquentes',
				items: [{ question: 'Nouvelle question ?', answer: 'Votre réponse.' }]
			}),
			gallery: () => ({
				id,
				type: 'gallery',
				heading: 'Galerie',
				full_width: false,
				images: []
			}),
			contact: () => ({
				id,
				type: 'contact',
				heading: '',
				text: '',
				show_booking: true
			}),
			reservation: () => ({
				id,
				type: 'reservation',
				heading: 'Prendre rendez-vous',
				text: '',
				note: ''
			})
		};
		doc.blocks.push(blocks[type]());
		touch();
	}

	function setTone(target, tone) {
		target.tone = tone;
		touch();
	}

	function previewHref(event) {
		if (editor.active) event.preventDefault();
	}
</script>

{#snippet toneControls(target)}
	<div class="ps-edit-controls">
		<span class="ps-inline-label">Fond :</span>
		{#each TONE_OPTIONS as [value, label] (value)}
			<button
				type="button"
				class:is-active={target.tone === value}
				onclick={() => setTone(target, value)}>{label}</button
			>
		{/each}
	</div>
{/snippet}

{#snippet partsEditor(owner)}
	{#each owner.parts || [] as part, pIndex (pIndex)}
		{#if part.type === 'p'}
			<div class="ps-part ps-part-p">
				{#if editor.active}
					<div class="ps-part-tools ps-edit-controls">
						<button type="button" disabled={pIndex === 0} onclick={() => movePart(owner, pIndex, -1)} title="Monter">↑</button>
						<button
							type="button"
							disabled={pIndex === owner.parts.length - 1}
							onclick={() => movePart(owner, pIndex, 1)}
							title="Descendre">↓</button
						>
						<button type="button" class="danger" onclick={() => removePart(owner, pIndex)}>Supprimer</button>
					</div>
				{/if}
				<div class="ps-paragraph-row">
					<EditableText as="p" class="ps-part-text" bind:value={part.text} placeholder="Paragraphe" multiline />
				</div>
			</div>
		{:else if part.type === 'list'}
			<div class="ps-part ps-part-list">
				{#if editor.active}
					<div class="ps-part-tools ps-edit-controls">
						<span class="ps-inline-label">Liste à puces</span>
						<button type="button" disabled={pIndex === 0} onclick={() => movePart(owner, pIndex, -1)} title="Monter">↑</button>
						<button
							type="button"
							disabled={pIndex === owner.parts.length - 1}
							onclick={() => movePart(owner, pIndex, 1)}
							title="Descendre">↓</button
						>
						<button type="button" class="danger" onclick={() => removePart(owner, pIndex)}>Supprimer la liste</button>
					</div>
				{/if}
				<ul class="ps-bullet-list">
					{#each part.items || [] as item, iIndex (iIndex)}
						<li>
							<span class="ps-list-line">
								<EditableText
									as="span"
									bind:value={part.items[iIndex]}
									placeholder="Élément"
									multiline
								/>
								{#if editor.active}
									<button
										type="button"
										class="ps-mini-btn danger"
										title="Supprimer l'élément"
										onclick={() => {
											part.items.splice(iIndex, 1);
											touch();
										}}>×</button
									>
								{/if}
							</span>
						</li>
					{/each}
				</ul>
				{#if editor.active}
					<div class="ps-edit-controls">
						<button
							type="button"
							onclick={() => {
								part.items.push('');
								touch();
							}}>+ Élément</button
						>
					</div>
				{/if}
			</div>
		{/if}
	{/each}
	{#if editor.active}
		<div class="ps-edit-controls">
			<button type="button" onclick={() => addPart(owner, 'p')}>+ Paragraphe</button>
			<button type="button" onclick={() => addPart(owner, 'list')}>+ Liste à puces</button>
		</div>
	{/if}
{/snippet}

{#snippet columnEditor(column, tone)}
	<div class="ps-text-cell ps-column tone-{tone} align-{column.align || 'center'}">
		<div class="ps-section-head" class:no-seps={!column.show_separators}>
			{#if column.show_separators !== false}<span class="ps-separator" aria-hidden="true"></span>{/if}
			<EditableText as="h2" class="ps-titre" bind:value={column.heading} placeholder="Titre de colonne" />
			{#if column.show_separators !== false}<span class="ps-separator" aria-hidden="true"></span>{/if}
		</div>
		{@render partsEditor(column)}
		{#if editor.active}
			<div class="ps-edit-controls">
				<button
					type="button"
					onclick={() => {
						column.align = column.align === 'left' ? 'center' : 'left';
						touch();
					}}>
					Alignement : {column.align === 'left' ? 'Gauche' : 'Centré'}
				</button>
				<button
					type="button"
					onclick={() => {
						column.show_separators = column.show_separators === false;
						touch();
					}}>
					{column.show_separators === false ? 'Afficher les filets' : 'Masquer les filets'}
				</button>
			</div>
		{/if}
	</div>
{/snippet}

{#each doc.blocks as block, index (block.id || index)}
	{#if block.type === 'hero'}
		<section class="ps-hero" data-block-id={block.id}>
			{#if block.image?.src}
				<EditableImage
					bind:image={block.image}
					class="ps-hero-media"
					imgClass="ps-hero-img"
					loading="eager"
					altFallback={block.title}
				/>
			{:else}
				<div class="ps-hero-fallback" aria-hidden="true"></div>
			{/if}
			<div class="ps-hero-overlay" aria-hidden="true"></div>
			<div class="ps-hero-content">
				<span class="ps-separator ps-hero-sep" aria-hidden="true"></span>
				<EditableText as="h1" class="ps-hero-title" bind:value={block.title} placeholder="Titre principal" multiline />
				{#if block.subtitle || (editor.active && !editor.settingsOpen)}
					<EditableText
						as="p"
						class="ps-hero-subtitle"
						bind:value={block.subtitle}
						placeholder="Sous-titre (optionnel)"
						multiline
					/>
				{/if}
				<span class="ps-separator ps-hero-sep" aria-hidden="true"></span>
			</div>
			{#if editor.active}
				<div class="ps-edit-controls ps-hero-controls">
					{#if !block.image?.src}
						<button type="button" onclick={() => replaceSingleImage(block)}>+ Image de fond</button>
					{/if}
					{#if block.image?.src}
						<button
							type="button"
							class="danger"
							onclick={() => {
								block.image = null;
								touch();
							}}>Retirer l'image de fond</button
						>
					{/if}
				</div>
			{/if}
		</section>
	{:else if block.type === 'section'}
		{@const hasMedia = Boolean(block.image?.src) && block.media_side !== 'none'}
		{@const mediaLeft = hasMedia && block.media_side === 'left'}
		<section
			class="ps-row ps-section {hasMedia ? `has-media media-${block.media_side}` : 'no-media'}"
			data-block-id={block.id}
		>
			{#if mediaLeft}
				<figure class="ps-media ps-media-left">
					<EditableImage bind:image={block.image} loading="lazy" altFallback={block.heading} />
				</figure>
			{/if}
			<div class="ps-text-cell tone-{block.tone || 'white'} align-{block.align || 'center'}">
				{#if block.show_heading !== false || editor.active}
					<div class="ps-section-head" class:no-seps={block.show_separators === false}>
						{#if block.show_separators !== false}<span class="ps-separator" aria-hidden="true"></span>{/if}
						{#if block.show_heading !== false || editor.active}
							<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Titre de section" />
						{/if}
						{#if block.show_separators !== false}<span class="ps-separator" aria-hidden="true"></span>{/if}
					</div>
				{/if}
				{@render partsEditor(block)}
				{#if block.cta || editor.active}
					<div class="ps-section-cta">
						{#if block.cta}
							<a class="ps-btn" href={block.cta.href} onclick={previewHref}>
								<EditableText as="span" bind:value={block.cta.label} placeholder="Libellé du bouton" />
							</a>
						{/if}
					</div>
				{/if}
				{#if editor.active}
					<div class="ps-edit-controls">
						<button
							type="button"
							onclick={() => {
								block.show_heading = block.show_heading === false;
								touch();
							}}>
							{block.show_heading === false ? 'Afficher le titre' : 'Masquer le titre'}
						</button>
						<button
							type="button"
							onclick={() => {
								block.show_separators = block.show_separators === false;
								touch();
							}}>
							{block.show_separators === false ? 'Afficher les filets' : 'Masquer les filets'}
						</button>
						<button
							type="button"
							onclick={() => {
								block.align = block.align === 'left' ? 'center' : 'left';
								touch();
							}}>
							Alignement : {block.align === 'left' ? 'Gauche' : 'Centré'}
						</button>
						{#if block.cta}
							<button
								type="button"
								class="danger"
								onclick={() => {
									block.cta = null;
									touch();
								}}>Supprimer le bouton</button
							>
						{:else}
							<button
								type="button"
								onclick={() => {
									block.cta = { label: 'Contact', href: '/contact' };
									touch();
								}}>+ Bouton</button
							>
						{/if}
						{#if block.image?.src}
							<button
								type="button"
								class="danger"
								onclick={() => {
									block.image = null;
									block.media_side = 'none';
									touch();
								}}>Supprimer l'image</button
							>
						{:else}
							<button type="button" onclick={() => replaceSingleImage(block)}>+ Image</button>
						{/if}
					</div>
					<div class="ps-edit-controls ps-edit-meta">
						{#if block.cta}
							<label class="ps-inline-label">
								Lien du bouton
								<input
									class="ps-inline-input"
									value={block.cta.href}
									oninput={(event) => {
										block.cta.href = event.currentTarget.value;
										touch();
									}}
								/>
							</label>
						{/if}
						{#if block.image?.src}
							<label class="ps-inline-label">
								Image
								<select
									class="ps-inline-input"
									value={block.media_side === 'none' ? 'none' : block.media_side || 'right'}
									onchange={(event) => {
										block.media_side = event.currentTarget.value;
										touch();
									}}
								>
									<option value="none">Sans image</option>
									<option value="right">Image à droite</option>
									<option value="left">Image à gauche</option>
								</select>
							</label>
						{/if}
					</div>
					{@render toneControls(block)}
				{/if}
			</div>
			{#if hasMedia && !mediaLeft}
				<figure class="ps-media ps-media-right">
					<EditableImage bind:image={block.image} loading="lazy" altFallback={block.heading} />
				</figure>
			{/if}
		</section>
	{:else if block.type === 'columns'}
		<section class="ps-row ps-columns" data-block-id={block.id}>
			{@render columnEditor(block.left, block.tone || 'white')}
			{@render columnEditor(block.right, block.tone || 'white')}
			{#if editor.active}
				<div class="ps-columns-controls ps-edit-controls">
					{#each TONE_OPTIONS as [value, label] (value)}
						<button type="button" class:is-active={block.tone === value} onclick={() => setTone(block, value)}>
							Fond : {label}
						</button>
					{/each}
				</div>
			{/if}
		</section>
	{:else if block.type === 'list'}
		<section class="ps-row ps-list-row" data-block-id={block.id}>
			<div class="ps-text-cell ps-list-panel tone-{block.tone || 'blue'} align-center">
				<div class="ps-section-head" class:no-seps={!block.show_separators}>
					{#if block.show_separators}<span class="ps-separator" aria-hidden="true"></span>{/if}
					<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Titre" />
					{#if block.show_separators}<span class="ps-separator" aria-hidden="true"></span>{/if}
				</div>
				{#if editor.active}
					{@render toneControls(block)}
					<div class="ps-edit-controls">
						<button
							type="button"
							onclick={() => {
								block.show_separators = !block.show_separators;
								touch();
							}}>
							{block.show_separators ? 'Masquer les filets' : 'Afficher les filets'}
						</button>
					</div>
				{/if}
			</div>
			<div class="ps-text-cell ps-list-content tone-white align-left">
				{#if (block.items || []).length}
					<ul class="ps-list-items">
						{#each block.items || [] as item, iIndex (iIndex)}
							<li>
								<span class="ps-list-line">
									<EditableText as="span" bind:value={block.items[iIndex]} placeholder="Élément" multiline />
									{#if editor.active}
										<button
											type="button"
											class="ps-mini-btn danger"
											title="Supprimer l'élément"
											onclick={() => removeListItem(block, iIndex)}>×</button
										>
									{/if}
								</span>
							</li>
						{/each}
					</ul>
				{/if}
				{#if (block.files || []).length}
					<ul class="ps-file-list">
						{#each block.files || [] as file, fIndex (fIndex)}
							<li>
								<a class="ps-file-link" href={file.href} target="_blank" rel="noopener" onclick={previewHref}>
									<span class="ps-file-icon" aria-hidden="true">PDF</span>
									<EditableText as="span" class="ps-file-label" bind:value={block.files[fIndex].label} placeholder="Document PDF" />
								</a>
								{#if editor.active}
									<div class="ps-edit-controls">
										<label class="ps-inline-label">
											Fichier
											<input
												class="ps-inline-input"
												value={file.href}
												oninput={(event) => {
													block.files[fIndex].href = event.currentTarget.value;
													touch();
												}}
											/>
										</label>
										<button type="button" class="danger" onclick={() => removeFile(block, fIndex)}>Supprimer</button>
									</div>
								{/if}
							</li>
						{/each}
					</ul>
				{/if}
				{#if block.note || editor.active}
					<div class="ps-list-note-wrap">
						<EditableText as="p" class="ps-list-note" bind:value={block.note} placeholder="Note (optionnel)" multiline />
					</div>
				{/if}
				{#if editor.active}
					<div class="ps-edit-controls">
						<button type="button" onclick={() => addListItem(block)}>+ Élément</button>
						<button type="button" onclick={() => addFile(block)}>+ Document PDF</button>
					</div>
				{/if}
			</div>
		</section>
	{:else if block.type === 'profile'}
		<section
			class="ps-row ps-profile {block.image?.src ? 'has-media media-left' : 'no-media'}"
			data-block-id={block.id}
		>
			{#if block.image?.src}
				<figure class="ps-media ps-profile-media">
					<EditableImage bind:image={block.image} loading="lazy" altFallback={block.heading} />
				</figure>
			{/if}
			<div class="ps-text-cell tone-white align-left ps-profile-text">
				<div class="ps-section-head no-seps ps-profile-head">
					<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Nom" />
					<EditableText as="p" class="ps-profile-role" bind:value={block.role} placeholder="Fonction" />
				</div>
				{#each block.paragraphs || [] as paragraph, pIndex (pIndex)}
					<div class="ps-paragraph-row">
						<EditableText
							as="p"
							class="ps-part-text"
							bind:value={block.paragraphs[pIndex]}
							placeholder="Paragraphe"
							multiline
						/>
						{#if editor.active}
							<button type="button" class="ps-mini-btn danger" onclick={() => removeParagraph(block, pIndex)}>×</button>
						{/if}
					</div>
				{/each}
				{#each block.subsections || [] as subsection, sIndex (sIndex)}
					<div class="ps-subsection">
						<EditableText
							as="h3"
							class="ps-subtitle"
							bind:value={block.subsections[sIndex].heading}
							placeholder="Sous-titre"
						/>
						{#each subsection.paragraphs || [] as paragraph, pIndex (pIndex)}
							<div class="ps-paragraph-row">
								<EditableText
									as="p"
									class="ps-part-text"
									bind:value={block.subsections[sIndex].paragraphs[pIndex]}
									placeholder="Paragraphe"
									multiline
								/>
								{#if editor.active}
									<button
										type="button"
										class="ps-mini-btn danger"
										onclick={() => {
											block.subsections[sIndex].paragraphs.splice(pIndex, 1);
											touch();
										}}>×</button
									>
								{/if}
							</div>
						{/each}
						{#if editor.active}
							<div class="ps-edit-controls">
								<button
									type="button"
									onclick={() => {
										block.subsections[sIndex].paragraphs.push('');
										touch();
									}}>+ Paragraphe</button
								>
								<button type="button" class="danger" onclick={() => removeSubsection(block, sIndex)}
									>Supprimer la sous-section</button
								>
							</div>
						{/if}
					</div>
				{/each}
				{#if editor.active}
					<div class="ps-edit-controls">
						<button type="button" onclick={() => addParagraph(block)}>+ Paragraphe</button>
						{#if block.image?.src}
							<button
								type="button"
								class="danger"
								onclick={() => {
									block.image = null;
									touch();
								}}>Supprimer l'image</button
							>
						{:else}
							<button type="button" onclick={() => replaceSingleImage(block)}>+ Image</button>
						{/if}
						<button type="button" onclick={() => addSubsection(block)}>+ Sous-section</button>
					</div>
				{/if}
			</div>
		</section>
	{:else if block.type === 'faq'}
		<section class="ps-row ps-faq-row" data-block-id={block.id}>
			<div class="ps-text-cell tone-white align-center ps-faq-inner">
				<div class="ps-section-head">
					<span class="ps-separator" aria-hidden="true"></span>
					<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Questions fréquentes" />
					<span class="ps-separator" aria-hidden="true"></span>
				</div>
				<div class="ps-faq-list">
					{#each block.items || [] as item, itemIndex (itemIndex)}
						<div class="ps-faq-item">
							<div class="ps-paragraph-row">
								<EditableText
									as="h3"
									class="ps-faq-question"
									bind:value={block.items[itemIndex].question}
									placeholder="Question"
								/>
								{#if editor.active}
									<button type="button" class="ps-mini-btn danger" onclick={() => removeFaqItem(block, itemIndex)}>×</button>
								{/if}
							</div>
							<EditableText
								as="p"
								class="ps-faq-answer"
								bind:value={block.items[itemIndex].answer}
								placeholder="Réponse"
								multiline
							/>
						</div>
					{/each}
				</div>
				{#if editor.active}
					<div class="ps-edit-controls">
						<button type="button" onclick={() => addFaqItem(block)}>+ Question</button>
					</div>
				{/if}
			</div>
		</section>
	{:else if block.type === 'gallery'}
		{#if block.full_width}
			<section class="ps-band" data-block-id={block.id}>
				{#each block.images || [] as image, iIndex (iIndex)}
					<figure class="ps-media ps-band-media">
						<EditableImage bind:image={block.images[iIndex]} imgClass="ps-band-img" loading="lazy" altFallback={block.heading} />
					</figure>
				{/each}
				{#if !(block.images || []).length && editor.active}
					<div class="ps-empty-media">Aucune image — ajoutez une image ci-dessous.</div>
				{/if}
				{#if editor.active}
					<div class="ps-edit-controls ps-band-controls">
						<button type="button" onclick={() => addImage(block)}>+ Image</button>
						<button
							type="button"
							onclick={() => {
								block.full_width = false;
								touch();
							}}>Désactiver le bandeau pleine largeur</button
						>
					</div>
				{/if}
			</section>
		{:else}
			<section class="ps-row ps-gallery-row" data-block-id={block.id}>
				<div class="ps-text-cell tone-white align-center ps-gallery-inner">
					{#if block.heading || editor.active}
						<div class="ps-section-head no-seps">
							<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Galerie" />
						</div>
					{/if}
					<div class="ps-gallery" data-count={(block.images || []).length}>
						{#each block.images || [] as image, iIndex (iIndex)}
							<figure class="ps-media ps-gallery-item">
								<EditableImage bind:image={block.images[iIndex]} imgClass="ps-gallery-img" loading="lazy" altFallback={block.heading} />
								{#if editor.active}
									<button
										type="button"
										class="ps-mini-btn danger ps-gallery-remove"
										onclick={() => removeImage(block, iIndex)}>Supprimer</button
									>
								{/if}
							</figure>
						{/each}
					</div>
					{#if editor.active}
						<div class="ps-edit-controls">
							<button type="button" onclick={() => addImage(block)}>+ Image</button>
							<button
								type="button"
								onclick={() => {
									block.full_width = true;
									touch();
								}}>Afficher en bandeau pleine largeur</button
							>
						</div>
					{/if}
				</div>
			</section>
		{/if}
	{:else if block.type === 'contact'}
		<section class="ps-row ps-contact-row" data-block-id={block.id}>
			<div class="ps-text-cell tone-white align-center ps-contact-inner">
				{#if block.heading || editor.active}
					<div class="ps-section-head">
						<span class="ps-separator" aria-hidden="true"></span>
						<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Titre (optionnel)" />
						<span class="ps-separator" aria-hidden="true"></span>
					</div>
				{/if}
				{#if block.text || editor.active}
					<EditableText as="p" class="ps-part-text ps-lead" bind:value={block.text} placeholder="Texte d'introduction (optionnel)" multiline />
				{/if}
				<ContactForm showBooking={block.show_booking !== false} />
				{#if editor.active}
					<div class="ps-edit-controls">
						<button
							type="button"
							onclick={() => {
								block.show_booking = block.show_booking === false;
								touch();
							}}>
							{block.show_booking === false
								? 'Proposer la prise de rendez-vous : Non'
								: 'Proposer la prise de rendez-vous : Oui'}
						</button>
					</div>
				{/if}
			</div>
		</section>
	{:else if block.type === 'reservation'}
		<section class="ps-row ps-reservation-row" data-block-id={block.id}>
			<div class="ps-text-cell tone-white align-center ps-reservation-inner">
				<div class="ps-section-head">
					<span class="ps-separator" aria-hidden="true"></span>
					<EditableText as="h2" class="ps-titre" bind:value={block.heading} placeholder="Prendre rendez-vous" />
					<span class="ps-separator" aria-hidden="true"></span>
				</div>
				<EditableText as="p" class="ps-part-text ps-lead" bind:value={block.text} placeholder="Texte d'introduction" multiline />
				<EditableText as="p" class="ps-form-help" bind:value={block.note} placeholder="Note (optionnel)" multiline />
				<ReservationForm />
			</div>
		</section>
	{/if}

	{#if editor.active && block.type !== 'hero'}
		<div class="ps-block-tools">
			<button type="button" onclick={() => moveBlock(index, -1)} disabled={index <= 1}>↑ Monter</button>
			<button type="button" onclick={() => moveBlock(index, 1)} disabled={index === doc.blocks.length - 1}
				>↓ Descendre</button
			>
			<button type="button" class="danger" onclick={() => removeBlock(index)}>Supprimer le bloc</button>
		</div>
	{/if}
{/each}

{#if editor.active}
	<div class="ps-edit-controls ps-block-add">
		<span class="ps-inline-label">Ajouter un bloc :</span>
		<button type="button" onclick={() => addBlock('section')}>+ Section texte & image</button>
		<button type="button" onclick={() => addBlock('columns')}>+ Deux colonnes</button>
		<button type="button" onclick={() => addBlock('list')}>+ Liste</button>
		<button type="button" onclick={() => addBlock('profile')}>+ Profil</button>
		<button type="button" onclick={() => addBlock('faq')}>+ FAQ</button>
		<button type="button" onclick={() => addBlock('gallery')}>+ Galerie</button>
		<button type="button" onclick={() => addBlock('contact')}>+ Contact</button>
		<button type="button" onclick={() => addBlock('reservation')}>+ Réservation</button>
	</div>
{/if}
