<script>
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import gsap from 'gsap';
	import { onRollyChange } from '$lib/scroll/rolly-store.js';
	import { editor, computePageEntrySchedule } from '$lib/edit/editor.svelte.js';

	let { theme = {} } = $props();

	let object1 = $state(null);
	let object2 = $state(null);
	let object3 = $state(null);
	let object4 = $state(null);

	const currentTheme = $derived(editor.active && editor.site?.theme ? editor.site.theme : theme);

	let unsubscribe = null;
	let setters = [];
	let introTweens = [];
	let elements = [];

	const speedOf = (key, fallback) => {
		const value = Number(currentTheme?.[key]);
		return Number.isFinite(value) ? Math.max(0, Math.min(0.95, value)) : fallback;
	};

	function playIntro(schedule = null, { force = false } = {}) {
		if (!browser || !elements.length) return;
		introTweens.forEach((tween) => tween?.kill());
		introTweens = [];
		gsap.killTweensOf(elements);
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce || (editor.active && !force)) {
			gsap.set(elements, { opacity: 1, scale: 1, clearProps: 'transform,opacity' });
			return;
		}
		const activeSchedule = schedule || computePageEntrySchedule(currentTheme || {});
		if (!activeSchedule) {
			gsap.set(elements, { opacity: 1, scale: 1, clearProps: 'transform,opacity' });
			return;
		}
		// Les objets mosaïques arrivent presque simultanément avec le contenu
		// (léger décalage configurable : background_delay / background_stagger).
		gsap.set(elements, { opacity: 0, scale: 0.82 });
		introTweens.push(
			gsap.to(elements, {
				opacity: 1,
				scale: 1,
				duration: Math.max(0.05, activeSchedule.dynamic.duration / 1000),
				stagger: activeSchedule.backgroundStagger,
				delay: activeSchedule.backgroundDelay,
				ease: activeSchedule.dynamic.gsapEase,
				clearProps: 'transform,opacity'
			})
		);
	}

	onMount(() => {
		const items = [
			{ el: object1, key: 'parallax_speed_1', fallback: 0.18 },
			{ el: object2, key: 'parallax_speed_2', fallback: 0.32 },
			{ el: object3, key: 'parallax_speed_3', fallback: 0.12 },
			{ el: object4, key: 'parallax_speed_4', fallback: 0.24 }
		].filter((item) => item.el);

		setters = items.map((item) => gsap.quickSetter(item.el, 'y', 'px'));
		elements = items.map((item) => item.el);

		unsubscribe = onRollyChange((state) => {
			const current = Number(state.current || 0);
			items.forEach((item, index) => {
				// Parallaxe verticale propre à chaque objet : translation Y uniquement.
				// (La rotation décorative est portée par l'enfant .object-shape.)
				const speed = speedOf(item.key, item.fallback);
				setters[index](-current * (1 - speed));
			});
		});

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		// Masque immédiatement les objets si l'animation d'entrée est active,
		// afin d'éviter tout flash avant le retrait du masque anti-flash.
		if (!reduce && !editor.active && computePageEntrySchedule(currentTheme || {}) && elements.length) {
			gsap.set(elements, { opacity: 0, scale: 0.82 });
		}

		const onPageEnter = (event) => {
			document.documentElement.dataset.psEntered = '1';
			playIntro(event?.detail?.schedule || null);
		};

		window.addEventListener('ps:page-enter', onPageEnter);
		// PageView déclenche l'événement au montage ; ce délai sert de secours
		// (page d'erreur sans PageView, par exemple).
		const fallbackTimer = setTimeout(() => {
			if (document.documentElement.dataset.psEntered !== '1') playIntro();
		}, 400);

		const onPreviewEntry = () => {
			if (!editor.active || !editor.settingsOpen || reduce) return;
			const schedule = computePageEntrySchedule(currentTheme || {});
			playIntro(schedule, { force: true });
		};
		window.addEventListener('ps:preview-page-entry', onPreviewEntry);

		return () => {
			clearTimeout(fallbackTimer);
			introTweens.forEach((tween) => tween?.kill());
			introTweens = [];
			window.removeEventListener('ps:page-enter', onPageEnter);
			window.removeEventListener('ps:preview-page-entry', onPreviewEntry);
			unsubscribe?.();
			unsubscribe = null;
		};
	});

	onDestroy(() => {
		unsubscribe?.();
	});
</script>

{#if browser}
	<div class="background-objects" aria-hidden="true">
		<div id="object-1" class="objects" bind:this={object1}>
			<span class="object-shape"></span>
		</div>
		<div id="object-2" class="objects" bind:this={object2}>
			<span class="object-shape"></span>
		</div>
		<div id="object-3" class="objects" bind:this={object3}>
			<span class="object-shape"></span>
		</div>
		<div id="object-4" class="objects" bind:this={object4}>
			<span class="object-shape"></span>
		</div>
	</div>
{/if}
