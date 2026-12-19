<script>
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import gsap from 'gsap';
	import {
		editor,
		resolveColorValue,
		resolveDynamic,
		computePageEntrySchedule,
		HEADER_INTRO_SELECTOR
	} from '$lib/edit/editor.svelte.js';
	import { parseColorHsla, hslToRgb, hslaToHex, normalizeHsla } from '$lib/edit/color.js';
	import EditableText from './EditableText.svelte';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { syncLocale } from '$lib/locale.svelte.js';

	let { site, user = null } = $props();

	let headerEl = $state(null);
	let logoEl = $state(null);
	let headerTween = null;
	const currentSite = $derived(editor.active && editor.site ? editor.site : site);
	const currentTheme = $derived((editor.active && editor.site?.theme) || site?.theme || {});
	const editable = $derived(Boolean(editor.active && !editor.settingsOpen));
	const identity = $derived(currentSite.identity || {});
	const navigation = $derived(currentSite.navigation || []);
	const currentPath = $derived.by(() => {
		const raw = page.url.pathname || '/';
		return raw.length > 1 ? raw.replace(/\/+$/, '') : '/';
	});

	$effect(() => {
		if (page.data?.locale) syncLocale(page.data.locale);
	});

	const logoLines = $derived([identity.logo_line1 || '', identity.logo_line2 || '']);
	// Lettres découpées pour l'animation GSAP éventuelle, regroupées par mot
	// pour conserver les retours à la ligne.
	const logoLinesTokens = $derived.by(() => {
		let index = 0;
		return logoLines.map((line) => {
			const tokens = [];
			let word = [];
			const flush = () => {
				if (word.length) {
					tokens.push({ type: 'word', letters: word });
					word = [];
				}
			};
			for (const char of Array.from(String(line))) {
				if (char === ' ') {
					flush();
					tokens.push({ type: 'space' });
				} else {
					word.push({ char, index, space: false });
					index += 1;
				}
			}
			flush();
			return tokens;
		});
	});
	const logoLetterCount = $derived(
		logoLinesTokens.reduce(
			(sum, line) =>
				sum + line.reduce((lineSum, token) => lineSum + (token.type === 'word' ? token.letters.length : 0), 0),
			0
		)
	);

	const HARMONY_OFFSETS = {
		analogous: [0, -30, 30, -60, 60, -90, 90, -15, 15, 45, -45, 75],
		complementary: [0, 180, 20, 200, -20, 160, 40, 220, -40, 140, 60, 240],
		split: [0, 150, 210, 30, 180, 330, -30, 120, 240, 60, 90, 270],
		triadic: [0, 120, 240, 25, 145, 265, -25, 95, 215, 50, 170, 290],
		tetradic: [0, 60, 180, 240, 30, 90, 210, 270, -30, 120, 150, 300],
		square: [0, 90, 180, 270, 45, 135, 225, 315, -45, 22, 112, 202]
	};

	let letterTimelines = [];
	let autoTimer = null;
	let hoverActive = false;
	let destroyed = false;
	let lastLogoSignature = null;

	function isActiveHref(href) {
		const clean = String(href || '').trim();
		if (!clean || clean === '#') return false;
		if (!clean.startsWith('/')) return false;
		const path = clean.length > 1 ? clean.replace(/\/+$/, '') : '/';
		if (path === '/') return currentPath === '/';
		return currentPath === path || currentPath.startsWith(`${path}/`);
	}

	function clamp01(value, min = 0, max = 1) {
		return Math.max(min, Math.min(max, value));
	}

	function letterColorSets(config) {
		const count = Math.max(2, Math.min(12, Math.round(Number(config?.colors_per_letter) || 4)));
		const harmony = HARMONY_OFFSETS[config?.harmony] ? config.harmony : 'analogous';
		const offsets = HARMONY_OFFSETS[harmony];
		const baseHex = resolveColorValue(
			currentTheme,
			config?.base_color,
			resolveColorValue(currentTheme, currentTheme.logo_hover_color, '#dab787')
		);
		const base = parseColorHsla(baseHex, '#dab787');
		const totalLetters = logoLetterCount;
		const sets = [];
		for (let index = 0; index < totalLetters; index += 1) {
			const colors = [];
			for (let step = 0; step < count; step += 1) {
				const offset = offsets[(step + index * 3) % offsets.length];
				const jitter = ((index * 17 + step * 29) % 11) - 5;
				const hue = (((base.h + offset + jitter) % 360) + 360) % 360;
				const sat = clamp01((base.s + (((step * 7 + index * 5) % 5) - 2) * 5) / 100, 0.25, 1);
				const light = clamp01((base.l + (((step * 11 + index * 3) % 5) - 2) * 5) / 100, 0.3, 0.85);
				const rgb = hslToRgb(hue, sat * 100, light * 100);
				const alpha = base.a ?? 1;
				colors.push(
					alpha < 0.995
						? hslaToHex(normalizeHsla({ h: hue, s: sat * 100, l: light * 100, a: alpha }))
						: `#${[rgb.r, rgb.g, rgb.b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
				);
			}
			sets.push(colors);
		}
		return sets;
	}

	function killLetterTimelines(reset = true) {
		for (const tl of letterTimelines) tl.kill();
		letterTimelines = [];
		if (reset && logoEl) {
			const letters = logoEl.querySelectorAll('.ps-logo-letter:not(.is-space)');
			if (letters.length) {
				gsap.killTweensOf(letters);
				gsap.to(letters, {
					color: '',
					rotation: 0,
					y: 0,
					duration: 0.35,
					ease: 'power2.out',
					clearProps: 'color,transform'
				});
			}
		}
	}

	function runLetterAnimation({ infinite = false, cycles = 2 } = {}) {
		if (!browser || destroyed || !logoEl) return;
		if (editor.active && !editor.settingsOpen) return;
		const config = currentTheme?.logo_animation || {};
		const dynamic = resolveDynamic(currentTheme, config.dynamic);
		const duration = Math.max(0.05, dynamic.duration / 1000);
		const delay = dynamic.delay / 1000;
		const stagger = dynamic.stagger / 1000;
		const ampRot = Math.max(0, Number(config.rotation_amplitude) || 0);
		const ampY = Math.max(0, Number(config.vertical_amplitude) || 0);
		const sets = letterColorSets(config);
		const letters = Array.from(logoEl.querySelectorAll('.ps-logo-letter:not(.is-space)'));
		if (!letters.length) return;

		killLetterTimelines(false);
		gsap.killTweensOf(letters);

		letters.forEach((el, index) => {
			const colors = sets[index] || sets[0] || ['#dab787'];
			const stepDuration = duration / Math.max(1, colors.length);
			const tl = gsap.timeline({
				repeat: infinite ? -1 : Math.max(0, cycles - 1),
				repeatRefresh: infinite,
				delay: delay + index * stagger,
				onComplete: infinite
					? null
					: () => {
							gsap.to(el, {
								color: '',
								rotation: 0,
								y: 0,
								duration: 0.35,
								ease: 'power2.out',
								clearProps: 'color,transform'
							});
						}
			});
			tl.set(el, { transformOrigin: '50% 50%' }, 0);
			colors.forEach((color, colorIndex) => {
				tl.to(
					el,
					{
						color,
						rotation: (Math.random() * 2 - 1) * ampRot,
						y: (Math.random() * 2 - 1) * ampY,
						duration: stepDuration,
						ease: dynamic.gsapEase
					},
					colorIndex * stepDuration
				);
			});
			letterTimelines.push(tl);
		});
	}

	function clearAutoTimer() {
		if (autoTimer) {
			clearTimeout(autoTimer);
			autoTimer = null;
		}
	}

	function scheduleAuto() {
		clearAutoTimer();
		if (!browser || destroyed) return;
		if (editor.active && !editor.settingsOpen) return;
		const config = currentTheme?.logo_animation || {};
		if (!config.auto_enabled) return;
		let seconds = Number(config.auto_interval) || 8;
		if (config.auto_mode === 'irregular') {
			const min = Math.max(1, Number(config.auto_interval_min) || 4);
			const max = Math.max(min, Number(config.auto_interval_max) || 12);
			seconds = min + Math.random() * (max - min);
		}
		autoTimer = setTimeout(() => {
			if (!destroyed && !hoverActive && !(editor.active && !editor.settingsOpen)) {
				runLetterAnimation({ infinite: false, cycles: 2 });
			}
			scheduleAuto();
		}, Math.max(1000, seconds * 1000));
	}

	function onLogoEnter() {
		if (editor.active && !editor.settingsOpen) return;
		const config = currentTheme?.logo_animation || {};
		if (config.hover_enabled === false) return;
		hoverActive = true;
		runLetterAnimation({ infinite: true });
	}

	function onLogoLeave() {
		if (!hoverActive) return;
		hoverActive = false;
		killLetterTimelines(true);
	}

	function playHeaderIntro(schedule = null) {
		if (!browser || !headerEl) return;
		if (editor.active && !editor.settingsOpen) return;
		headerTween?.kill();
		headerTween = null;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const activeSchedule = schedule || computePageEntrySchedule(currentTheme || {});
		const items = headerEl.querySelectorAll(HEADER_INTRO_SELECTOR);
		if (reduce || !activeSchedule) {
			gsap.killTweensOf(items);
			gsap.set(items, { clearProps: 'transform,opacity' });
			return;
		}
		if (!items.length) return;
		document.documentElement.classList.add('ps-intro-running');
		gsap.killTweensOf(items);
		headerTween = gsap.fromTo(
			items,
			{ y: 22, opacity: 0 },
			{
				y: 0,
				opacity: 1,
				duration: activeSchedule.headerDuration,
				stagger: activeSchedule.headerStagger,
				delay: activeSchedule.dynamic.delay / 1000,
				ease: activeSchedule.dynamic.gsapEase,
				clearProps: 'transform,opacity'
			}
		);
	}

	onMount(() => {
		const onPageEnter = (event) => {
			playHeaderIntro(event?.detail?.schedule || null);
		};
		const onPreviewEntry = () => {
			if (editor.active && editor.settingsOpen) {
				const schedule = computePageEntrySchedule(currentTheme || {});
				playHeaderIntro(schedule);
			}
		};
		window.addEventListener('ps:page-enter', onPageEnter);
		window.addEventListener('ps:preview-page-entry', onPreviewEntry);

		// Filet de sécurité pour les pages sans PageView (erreur 404) : si
		// aucun événement n'arrive, on affiche simplement l'en-tête.
		const fallbackTimer = setTimeout(() => {
			if (document.documentElement.dataset.psEntered !== '1') {
				const items = headerEl?.querySelectorAll(HEADER_INTRO_SELECTOR) || [];
				gsap.killTweensOf(items);
				gsap.set(items, { clearProps: 'transform,opacity' });
			}
		}, 600);

		scheduleAuto();

		return () => {
			clearTimeout(fallbackTimer);
			headerTween?.kill();
			headerTween = null;
			window.removeEventListener('ps:page-enter', onPageEnter);
			window.removeEventListener('ps:preview-page-entry', onPreviewEntry);
		};
	});

	$effect(() => {
		if (!browser) return;
		const config = currentTheme?.logo_animation || {};
		const dynamic = resolveDynamic(currentTheme || {}, config.dynamic);
		const signature = JSON.stringify([
			config.hover_enabled === true,
			config.dynamic || '',
			config.colors_per_letter,
			config.harmony,
			config.rotation_amplitude,
			config.vertical_amplitude,
			config.base_color,
			config.auto_enabled,
			config.auto_mode,
			config.auto_interval,
			config.auto_interval_min,
			config.auto_interval_max,
			dynamic.duration,
			dynamic.delay,
			dynamic.stagger,
			dynamic.easing
		]);
		const configChanged = lastLogoSignature !== null && signature !== lastLogoSignature;
		lastLogoSignature = signature;
		if (editor.active && !editor.settingsOpen) {
			clearAutoTimer();
			hoverActive = false;
			killLetterTimelines(true);
			return;
		}
		if (config.hover_enabled !== true) {
			hoverActive = false;
			killLetterTimelines(true);
		} else if (hoverActive) {
			runLetterAnimation({ infinite: true });
		} else if (configChanged && editor.active && editor.settingsOpen) {
			runLetterAnimation({ infinite: false, cycles: 1 });
		}
		scheduleAuto();
	});

	onDestroy(() => {
		destroyed = true;
		clearAutoTimer();
		killLetterTimelines(false);
		headerTween?.kill();
		headerTween = null;
	});

	function updateIdentity(key, value) {
		if (editor.active && editor.site) editor.site.identity[key] = value;
	}

	function updateNavLabel(index, value) {
		if (editor.active && editor.site) editor.site.navigation[index].label = value;
	}
</script>

<header
	bind:this={headerEl}
	class="ps-header"
	data-header-layout={currentTheme.header_layout || 'row'}
	data-header-justify={currentTheme.header_justify || 'auto'}
>
	<div class="ps-header-inner">
		<div class="site-branding">
			<div class="site-logo">
				<a
					href="/"
					class="ps-logo-link"
					aria-label={`${logoLines[0]} ${logoLines[1]} — Accueil`}
					onclick={(event) => {
						if (editor.active) event.preventDefault();
					}}
				>
					{#if editable}
						<EditableText
							as="span"
							value={identity.logo_line1}
							placeholder="Ligne 1"
							oninput={(v) => updateIdentity('logo_line1', v)}
						/><br />
						<EditableText
							as="span"
							value={identity.logo_line2}
							placeholder="Ligne 2"
							oninput={(v) => updateIdentity('logo_line2', v)}
						/>
					{:else}
						<span
							class="ps-logo-text"
							bind:this={logoEl}
							role="img"
							aria-label={`${logoLines[0]} ${logoLines[1]}`}
							onpointerenter={onLogoEnter}
							onpointerleave={onLogoLeave}
						>
							{#each logoLinesTokens as line, lineIndex}
								{#if lineIndex > 0}<br />{/if}
								{#each line as token, tokenIndex (tokenIndex)}
									{#if token.type === 'word'}
										<span class="ps-logo-word">
											{#each token.letters as item (item.index)}
												<span class="ps-logo-letter" aria-hidden="true">{item.char}</span>
											{/each}
										</span>
									{:else}
										<span class="ps-logo-letter is-space" aria-hidden="true">&#160;</span>
									{/if}
								{/each}
							{/each}
						</span>
					{/if}
				</a>
			</div>
		</div>

		<div class="ps-header-nav">
			<ul class="site-menu" data-menu-layout={currentTheme.menu_layout || 'row'}>
				{#each navigation as item, index (index)}
					<li style={`--ps-menu-item-index:${index}`} class:is-active={isActiveHref(item.href)}>
						{#if editable}
							<a
								href={item.href}
								aria-current={isActiveHref(item.href) ? 'page' : undefined}
								onclick={(event) => {
									if (editor.active) event.preventDefault();
								}}
							>
								<EditableText
									as="span"
									value={item.label}
									placeholder="Lien"
									oninput={(v) => updateNavLabel(index, v)}
								/>
							</a>
						{:else}
							<a href={item.href} aria-current={isActiveHref(item.href) ? 'page' : undefined}>{item.label}</a>
						{/if}
					</li>
				{/each}
			</ul>
			<LanguageSwitcher />
		</div>
	</div>
</header>
