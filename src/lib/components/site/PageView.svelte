<script>
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { page as pageState } from '$app/state';
	import gsap from 'gsap';
	import { editor, computePageEntrySchedule } from '$lib/edit/editor.svelte.js';
	import PageBlocks from './PageBlocks.svelte';

	let { page } = $props();
	let introTween = null;
	let enterFrame = 0;
	let finishTimer = 0;
	let introOwner = null;
	let rootEl = $state(null);

	const doc = $derived(
		editor.active && editor.page && editor.page.slug === page.slug ? editor.page.doc : page.doc
	);
	const site = $derived(editor.active && editor.site ? editor.site : pageState.data?.site || {});
	const siteSeo = $derived(site.seo || {});
	const identity = $derived(site.identity || {});
	const pageSeo = $derived(doc?.seo || {});
	const isHome = $derived(page.slug === 'accueil');
	const hasHero = $derived(doc?.blocks?.[0]?.type === 'hero');

	$effect(() => {
		if (!browser) return;
		const siteEl = rootEl?.closest?.('.ps-site');
		if (siteEl) siteEl.classList.toggle('no-hero', !hasHero);
	});

	const canonicalBase = $derived.by(() => {
		const raw = String(siteSeo.canonical_base || '').trim();
		const fallbackOrigin = pageState.url?.origin || '';
		return (raw || fallbackOrigin).replace(/\/+$/, '');
	});
	const canonicalUrl = $derived.by(() => {
		if (!canonicalBase) return '';
		if (isHome) return `${canonicalBase}/`;
		const path = `/${String(page.slug || '').replace(/^\/+|\/+$/g, '')}`;
		return `${canonicalBase}${path}`;
	});
	const siteName = $derived(siteSeo.site_name || identity.logo_line1 || 'Patrimoine & Sérénité');
	const metaTitle = $derived.by(() => {
		const custom = String(pageSeo.title || '').trim();
		if (custom) return custom;
		const rawTitle = String(doc?.title || page.title || '').trim() || siteName;
		if (isHome) {
			return String(siteSeo.default_title || '').trim() || `${siteName} - Conseil en gestion de patrimoine`;
		}
		const template = String(siteSeo.title_template || '%s - ' + siteName);
		return template.includes('%s') ? template.replace('%s', rawTitle) : `${rawTitle} - ${siteName}`;
	});
	const metaDescription = $derived(
		String(pageSeo.description || siteSeo.description || '').trim() || description(doc)
	);
	const metaKeywords = $derived(String(siteSeo.keywords || '').trim());
	const metaRobots = $derived(
		siteSeo.robots_index === false || pageSeo.robots === 'noindex'
			? 'noindex, nofollow'
			: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
	);
	const ogImage = $derived.by(() => {
		const raw = String(pageSeo.og_image || siteSeo.og_image || '/images/hero-accueil.jpg').trim();
		if (!raw) return '';
		if (/^https?:\/\//i.test(raw)) return raw;
		return `${canonicalBase}${raw.startsWith('/') ? raw : `/${raw}`}`;
	});
	const twitterHandle = $derived.by(() => {
		const raw = String(siteSeo.twitter_handle || '').trim();
		if (!raw) return '';
		return raw.startsWith('@') ? raw : `@${raw}`;
	});
	const locale = $derived(siteSeo.locale || 'fr_FR');

	// Sélecteur des éléments du contenu animés un par un (même liste que le
	// masque anti-flash CSS). Les champs de formulaire apparaissent rapidement.
	const CONTENT_SELECTOR = [
		'h1',
		'h2',
		'h3',
		'h4',
		'p',
		'.ps-bullet-list > li',
		'.ps-list-items > li',
		'.ps-file-list > li',
		'figure.ps-media',
		'.ps-form-field',
		'.ps-form-actions',
		'.ps-form-status'
	].join(', ');

	function beginIntroRunning() {
		const html = document.documentElement;
		introOwner = `${Date.now()}-${Math.random()}`;
		html._psIntroOwner = introOwner;
		html.dataset.psAnimating = '1';
		delete html.dataset.psNavigating;
		html.classList.add('ps-intro-running');
	}

	function finishIntro() {
		if (!browser || !introOwner) return;
		const html = document.documentElement;
		if (html._psIntroOwner !== introOwner) return;
		html.classList.remove('ps-intro-pending', 'ps-intro-running');
		delete html._psIntroOwner;
		delete html.dataset.psAnimating;
		introOwner = null;
	}

	function clearIntroPending() {
		if (!browser) return;
		const html = document.documentElement;
		html.classList.remove('ps-intro-pending', 'ps-intro-running');
		delete html._psIntroOwner;
		delete html.dataset.psAnimating;
		delete html.dataset.psNavigating;
	}

	function collectContentItems(main) {
		if (!main) return [];
		return Array.from(main.querySelectorAll(CONTENT_SELECTOR)).filter((el) => {
			if (el.closest('.ps-edit-controls, .ps-block-tools, .ps-editor-toolbar, .ps-image-replace')) return false;
			if (el.matches('p') && el.closest('.ps-form-field, .ps-form-actions, .ps-form-status')) return false;
			if (el.matches('p') && el.closest('.ps-edit-controls, .ps-block-tools')) return false;
			if (el.closest('.ps-no-intro')) return false;
			return true;
		});
	}

	function animateContentItems(items, schedule) {
		// Les transitions CSS de survol sont neutralisées pendant l'entrée GSAP
		// pour que gsap.set(opacity: 0) soit immédiat (pas de fondu parasite).
		beginIntroRunning();
		gsap.killTweensOf(items);
		gsap.set(items, { y: 24, opacity: 0 });
		const baseDuration = Math.max(0.05, schedule.dynamic.duration / 1000);
		const baseStagger = Math.max(0, schedule.dynamic.stagger / 1000);
		const formDuration = Math.max(0.18, Math.min(baseDuration, 0.42));
		const formStagger = Math.max(0.03, Math.min(baseStagger || 0.06, 0.06));
		const timeline = gsap.timeline({
			delay: schedule.contentDelay,
			onComplete: finishIntro
		});
		let position = 0;
		for (const el of items) {
			const isFormField = Boolean(el.closest('.ps-form-field, .ps-form-actions, .ps-form-status'));
			timeline.to(
				el,
				{
					y: 0,
					opacity: 1,
					duration: isFormField ? formDuration : baseDuration,
					ease: schedule.dynamic.gsapEase,
					clearProps: 'transform,opacity'
				},
				position
			);
			position += isFormField ? formStagger : baseStagger;
		}
		introTween = timeline;
	}

	// Rejoue la séquence complète (header + contenu + objets) pour l'aperçu en
	// direct pendant l'édition des paramètres d'animation.
	function replayEntryPreview() {
		if (!browser || !editor.active || !editor.settingsOpen) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		introTween?.kill();
		introTween = null;
		const theme = editor.site?.theme || {};
		const previewSchedule = computePageEntrySchedule(theme, { navigation: false });
		const main = document.querySelector('.ps-site main');
		const items = collectContentItems(main);
		if (!previewSchedule) {
			gsap.killTweensOf(items);
			if (items.length) gsap.set(items, { clearProps: 'transform,opacity' });
			finishIntro();
			return;
		}
		if (items.length) animateContentItems(items, previewSchedule);
	}

	onMount(() => {
		if (!browser) return;
		const html = document.documentElement;
		const isInitialLoad = html.dataset.psBooted !== '1';
		html.dataset.psBooted = '1';
		delete html.dataset.psNavigating;
		window.addEventListener('ps:preview-page-entry', replayEntryPreview);

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce || editor.active) {
			if (isInitialLoad || reduce) clearIntroPending();
			return;
		}

		// Séquence complète à chaque chargement ET à chaque navigation interne.
		const theme = pageState.data?.site?.theme || {};
		const schedule = computePageEntrySchedule(theme, { navigation: false });
		if (!schedule) {
			clearIntroPending();
			return;
		}

		const main = document.querySelector('.ps-site main');
		const items = collectContentItems(main);
		if (items.length) animateContentItems(items, schedule);

		enterFrame = requestAnimationFrame(() => {
			// Les états initiaux GSAP sont appliqués : on déclenche header +
			// objets de fond, puis on retire le masque anti-flash.
			window.dispatchEvent(new CustomEvent('ps:page-enter', { detail: { schedule } }));
			html.dataset.psEntered = '1';
			if (items.length) {
				if (html._psIntroOwner === introOwner) html.classList.remove('ps-intro-pending');
			} else {
				html.classList.remove('ps-intro-pending');
				const totalMs =
					(schedule.backgroundDelay + schedule.dynamic.duration / 1000 + schedule.backgroundStagger * 4) *
						1000 +
					180;
				finishTimer = setTimeout(finishIntro, totalMs);
			}
		});
	});

	onDestroy(() => {
		if (browser) {
			cancelAnimationFrame(enterFrame);
			clearTimeout(finishTimer);
			window.removeEventListener('ps:preview-page-entry', replayEntryPreview);
		}
		introTween?.kill();
		introTween = null;
		if (browser) {
			const html = document.documentElement;
			// Navigation interne en cours : le masque ajouté par beforeNavigate
			// doit rester en place pour la page suivante.
			if (html.dataset.psNavigating === '1') return;
		}
		finishIntro();
	});

	function description(input) {
		for (const block of input?.blocks || []) {
			if (block.type === 'hero') {
				if (block.subtitle) return String(block.subtitle).replace(/\s+/g, ' ').trim().slice(0, 160);
				continue;
			}
			const fromParts = block.parts?.find((part) => part.type === 'p' && part.text)?.text;
			const text = fromParts || block.text || block.paragraphs?.[0] || block.items?.[0]?.answer || '';
			if (text) return String(text).replace(/\s+/g, ' ').trim().slice(0, 160);
		}
		return 'Patrimoine & Sérénité - Conseil en gestion de patrimoine indépendant.';
	}
</script>

<svelte:head>
	<title>{metaTitle}</title>
	<meta name="description" content={metaDescription} />
	{#if metaKeywords}<meta name="keywords" content={metaKeywords} />{/if}
	<meta name="robots" content={metaRobots} />
	{#if canonicalUrl}<link rel="canonical" href={canonicalUrl} />{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content={locale} />
	<meta property="og:title" content={metaTitle} />
	<meta property="og:description" content={metaDescription} />
	{#if canonicalUrl}<meta property="og:url" content={canonicalUrl} />{/if}
	{#if ogImage}
		<meta property="og:image" content={ogImage} />
		<meta property="og:image:alt" content={metaTitle} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={metaTitle} />
	<meta name="twitter:description" content={metaDescription} />
	{#if ogImage}<meta name="twitter:image" content={ogImage} />{/if}
	{#if twitterHandle}<meta name="twitter:site" content={twitterHandle} />{/if}
</svelte:head>

<div bind:this={rootEl} class="ps-page" data-page-slug={page.slug}>
	{#if !hasHero}
		<section class="ps-row ps-page-title-row">
			<div class="ps-text-cell tone-blue align-center">
				<div class="ps-section-head">
					<span class="ps-separator" aria-hidden="true"></span>
					<h1 class="ps-page-title">{doc.title || page.title}</h1>
					<span class="ps-separator" aria-hidden="true"></span>
				</div>
			</div>
		</section>
	{/if}
	<PageBlocks {doc} />
</div>
