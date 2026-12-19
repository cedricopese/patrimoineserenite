import { toast } from '$lib/ui/toast.svelte.js';
import { fontByName, normalizeFontId } from '$lib/edit/fonts.js';

export const editor = $state({
	active: false,
	loading: false,
	saving: false,
	publishing: false,
	dirty: false,
	slug: '',
	page: null,
	site: null,
	mediaOpen: false,
	settingsOpen: false,
	media: [],
	mediaLoading: false,
	status: ''
});

let mediaCallback = null;

const COLOR_VARS = {
	text_color: '--ps-text',
	background_color: '--ps-bg',
	heading_color: '--ps-heading-color',
	paragraph_color: '--ps-paragraph-color',
	link_color: '--ps-link-color',
	link_hover_color: '--ps-link-hover-color',
	link_underline: '--ps-link-underline',
	header_bg: '--ps-header-bg',
	header_text_color: '--ps-header-text-color',
	menu_color: '--ps-menu-color',
	menu_hover_color: '--ps-menu-hover-color',
	menu_hover_bg: '--ps-menu-hover-bg',
	menu_item_bg: '--ps-menu-item-bg',
	footer_bg: '--ps-footer-bg',
	footer_color: '--ps-footer-color',
	button_bg: '--ps-button-bg',
	button_color: '--ps-button-color',
	button_hover_bg: '--ps-button-hover-bg',
	button_hover_color: '--ps-button-hover-color',
	button_border_color: '--ps-button-border-color',
	button_hover_border_color: '--ps-button-hover-border-color',
	logo_hover_color: '--ps-logo-hover',
	input_bg: '--ps-input-bg',
	input_border_color: '--ps-input-border-color',
	input_text_color: '--ps-input-text-color',
	form_bg: '--ps-form-bg',
	scrollbar_color: '--ps-scrollbar-color'
};

const AUTO_PX_VARS = {
	site_padding_x: '--ps-site-padding-x',
	site_padding_x_mobile: '--ps-site-padding-x-mobile',
	site_padding_top: '--ps-site-padding-top',
	site_padding_bottom: '--ps-site-padding-bottom',
	main_gap: '--ps-main-gap',
	header_padding_x: '--ps-header-padding-x',
	header_padding_y: '--ps-header-padding-y',
	logo_font_size: '--ps-logo-font-size',
	menu_width: '--ps-menu-width',
	menu_gap: '--ps-menu-gap',
	menu_font_size: '--ps-menu-font-size',
	menu_item_padding_x: '--ps-menu-item-padding-x',
	menu_item_padding_y: '--ps-menu-item-padding-y',
	menu_item_radius: '--ps-menu-item-radius',
	body_font_size: '--ps-body-font-size',
	paragraph_font_size: '--ps-paragraph-font-size',
	h1_font_size: '--ps-h1-font-size',
	h2_font_size: '--ps-h2-font-size',
	h3_font_size: '--ps-h3-font-size',
	footer_font_size: '--ps-footer-font-size',
	button_font_size: '--ps-button-font-size',
	button_padding_x: '--ps-button-padding-x',
	button_padding_y: '--ps-button-padding-y',
	image_radius: '--ps-image-radius',
	scrollbar_width: '--ps-scrollbar-width'
};

const AUTO_PX_VARS_EXTRA = {
	scrollbar_hover_width: '--ps-scrollbar-hover-width'
};

export const ELEMENT_STATE_TYPES = ['menu', 'heading', 'paragraph', 'link'];
export const DYNAMIC_EASING_CSS = {
	fluid: 'cubic-bezier(0.16, 1, 0.3, 1)',
	soft: 'cubic-bezier(0.65, 0, 0.35, 1)',
	natural: 'cubic-bezier(0.33, 1, 0.68, 1)',
	linear: 'linear',
	stop3: 'steps(3, end)',
	stop6: 'steps(6, end)',
	stop12: 'steps(12, end)'
};
export const DYNAMIC_EASING_GSAP = {
	fluid: 'expo.out',
	soft: 'power2.inOut',
	natural: 'power3.out',
	linear: 'none'
};
export const HARMONY_MODES = [
	['analogous', 'Analogues'],
	['complementary', 'Complémentaires'],
	['split', 'Complémentaires divisées'],
	['triadic', 'Triadiques'],
	['tetradic', 'Tétradiques'],
	['square', 'Carrées']
];

const ALL_THEME_VARS = [
	...Object.values(COLOR_VARS),
	...Object.values(AUTO_PX_VARS),
	...Object.values(AUTO_PX_VARS_EXTRA),
	'--ps-radius',
	'--ps-site-max-width',
	'--ps-header-max-width',
	'--ps-header-col-width',
	'--ps-header-width',
	'--ps-body-line-height',
	'--ps-body-font-weight',
	'--ps-heading-weight',
	'--ps-heading-letter-spacing',
	'--ps-heading-transform',
	'--ps-paragraph-line-height',
	'--ps-paragraph-weight',
	'--ps-menu-font-weight',
	'--ps-menu-letter-spacing',
	'--ps-menu-align',
	'--ps-menu-text-align',
	'--ps-menu-align-mobile',
	'--ps-menu-text-align-mobile',
	'--ps-logo-weight',
	'--ps-objects-opacity',
	'--ps-objects-scale',
	'--ps-font-display',
	'--ps-font-body',
	'--ps-font-accent',
	'--ps-font-menu',
	'--ps-accent',
	'--ps-primary',
	'--ps-muted',
	'--ps-section-grey',
	'--ps-button-border-width',
	'--ps-button-transition',
	'--ps-button-transition-easing',
	'--ps-header-justify',
	'--ps-header-align',
	'--ps-header-align-grid',
	'--ps-header-text-align',
	'--ps-header-text-align-mobile',
	'--ps-header-gap',
	'--ps-menu-display',
	'--ps-menu-direction',
	'--ps-menu-wrap',
	'--ps-menu-columns',
	'--ps-menu-justify',
	'--ps-list-display',
	'--ps-list-direction',
	'--ps-list-wrap',
	'--ps-list-columns',
	'--ps-list-justify',
	'--ps-list-align',
	'--ps-buttons-justify',
	'--ps-buttons-align',
	'--ps-gallery-display',
	'--ps-gallery-direction',
	'--ps-gallery-wrap',
	'--ps-gallery-columns',
	'--ps-gallery-item-flex',
	'--ps-gallery-item-width',
	'--ps-gallery-gap',
	'--ps-gallery-justify',
	'--ps-gallery-align',
	...ELEMENT_STATE_TYPES.flatMap((type) => [
		`--ps-anim-${type}-duration`,
		`--ps-anim-${type}-delay`,
		`--ps-anim-${type}-stagger`,
		`--ps-anim-${type}-easing`,
		...['normal', 'hover'].flatMap((state) =>
			['tx', 'ty', 'scale', 'rotate', 'opacity', 'ls', 'color', 'bg'].map(
				(prop) => `--ps-state-${type}-${state}-${prop}`
			)
		)
	])
];

export function resolveColorValue(theme, value, fallback = '') {
	const raw = String(value ?? '').trim();
	if (!raw) return fallback || '';
	if (raw.startsWith('palette:')) {
		const id = raw.slice(8).trim().toLowerCase();
		const colors = Array.isArray(theme?.theme_colors) ? theme.theme_colors : [];
		const entry = colors.find((item) => String(item.id).toLowerCase() === id);
		return entry?.value || fallback || '';
	}
	return raw;
}

export function resolveDynamic(theme, id) {
	const dynamics = Array.isArray(theme?.motion_dynamics) && theme.motion_dynamics.length
		? theme.motion_dynamics
		: [{ id: 'fluid', name: 'Fluide', duration: 650, delay: 0, stagger: 110, easing: 'fluid' }];
	const dyn = dynamics.find((item) => item.id === id) || dynamics[0];
	const easing = DYNAMIC_EASING_CSS[dyn.easing] ? dyn.easing : 'fluid';
	return {
		id: dyn.id,
		name: dyn.name || dyn.id,
		duration: Math.max(0, Number(dyn.duration) || 0),
		delay: Math.max(0, Number(dyn.delay) || 0),
		stagger: Math.max(0, Number(dyn.stagger) || 0),
		easing,
		easingCss: DYNAMIC_EASING_CSS[easing],
		gsapEase:
			DYNAMIC_EASING_GSAP[easing] ||
			((p) => {
				const steps = Number(String(easing).replace(/\D+/g, '')) || 6;
				return Math.floor(p * steps) / steps;
			})
	};
}

function fontFamilyName(value, fallback = 'ACaslon Pro') {
	const raw = String(value || '').trim();
	if (!raw) return fallback;
	try {
		const font = fontByName(normalizeFontId(raw));
		return font?.name || fallback;
	} catch {
		return fallback;
	}
}

function fontStack(value, fallbackName = 'ACaslon Pro') {
	const name = fontFamilyName(value, fallbackName);
	const serif = /caslon|marta|georgia|garamond|times|serif|playfair|cormorant|libre/i.test(name);
	return `'${name}', ${serif ? "Georgia, 'Times New Roman', serif" : "'Helvetica Neue', Arial, sans-serif"}`;
}

function alignValue(value, fallback = 'flex-start') {
	if (value === 'center') return 'center';
	if (value === 'right') return 'flex-end';
	if (value === 'left') return 'flex-start';
	if (value === 'flex-end') return 'flex-end';
	if (value === 'flex-start') return 'flex-start';
	return fallback;
}

function textAlignValue(value, fallback = 'left') {
	if (value === 'center' || value === 'right' || value === 'left') return value;
	return fallback;
}

export const HEADER_INTRO_SELECTOR = '.site-logo, .site-menu > li, .ps-lang';
export const HEADER_INTRO_SCOPED_SELECTOR = HEADER_INTRO_SELECTOR.split(',')
	.map((part) => `.ps-site header ${part.trim()}`)
	.join(', ');

function numberOr(value, fallback) {
	const num = Number(value);
	return Number.isFinite(num) ? num : fallback;
}

/**
 * Calcule le planning complet de l'animation d'entrée de page :
 * header (lent, séquentiel) → contenu (séquentiel) → objets de fond.
 */
export function computePageEntrySchedule(theme = {}, { navigation = false } = {}) {
	const pa = theme.page_animation || {};
	if (pa.enabled === false) return null;
	const dynamic = resolveDynamic(theme, pa.dynamic);
	const headerDuration = Math.max(0.05, numberOr(pa.header_duration, 900) / 1000);
	const headerStagger = Math.max(0, numberOr(pa.header_stagger, 140) / 1000);
	let headerCount = 0;
	if (typeof document !== 'undefined') {
		headerCount = document.querySelectorAll(HEADER_INTRO_SCOPED_SELECTOR).length;
	}
	if (!headerCount) headerCount = 8;
	// Séquence complète (première visite comme navigation interne) :
	// header séquentiel plus lent, puis contenu séquentiel, puis objets de fond
	// avec un léger décalage configurable.
	const contentDelay =
		headerDuration + Math.max(0, headerCount - 1) * headerStagger + dynamic.delay / 1000;
	const backgroundDelay = contentDelay + Math.max(0, numberOr(pa.background_delay, 180) / 1000);
	const backgroundStagger = Math.max(0, numberOr(pa.background_stagger, 90) / 1000);
	return {
		dynamic,
		headerDuration,
		headerStagger,
		headerCount,
		contentDelay,
		backgroundDelay,
		backgroundStagger,
		navigation
	};
}

export function buildThemeVars(theme = {}) {
	const vars = {};
	const set = (name, value) => {
		if (value !== undefined && value !== null && value !== '') vars[name] = String(value);
	};

	for (const [key, cssVar] of Object.entries(COLOR_VARS)) {
		const resolved = resolveColorValue(theme, theme[key], '');
		if (resolved) set(cssVar, resolved);
	}

	for (const [key, cssVar] of Object.entries(AUTO_PX_VARS)) {
		const value = Number(theme[key]);
		if (Number.isFinite(value) && value > 0) set(cssVar, `${value}px`);
	}
	for (const [key, cssVar] of Object.entries(AUTO_PX_VARS_EXTRA)) {
		const value = Number(theme[key]);
		if (Number.isFinite(value) && value > 0) set(cssVar, `${value}px`);
	}

	// Couleurs dérivées de la palette (accents, fonds de section, textes secondaires).
	set('--ps-accent', resolveColorValue(theme, 'palette:accent', '#dab787'));
	set('--ps-primary', resolveColorValue(theme, 'palette:primary', '#2f446d'));
	set('--ps-muted', resolveColorValue(theme, 'palette:muted', '#b7b3b1'));
	set('--ps-section-grey', resolveColorValue(theme, 'palette:section-grey', '#dcdcdc'));

	const radius = String(theme.radius ?? '').trim();
	if (radius) set('--ps-radius', radius);

	// Largeur du contenu du site
	const siteWidthMode = theme.site_width_mode === 'fixed' ? 'fixed' : 'full';
	const siteFixedWidth = Math.max(320, Math.min(2400, Number(theme.site_fixed_width) || 800));
	set('--ps-site-max-width', siteWidthMode === 'fixed' ? `${siteFixedWidth}px` : '100%');

	// Largeur de l'en-tête (pleine largeur ou largeur fixe)
	if (theme.header_width_mode === 'fixed') {
		const headerWidth = Math.max(180, Math.min(2400, Number(theme.header_fixed_width) || 1200));
		set('--ps-header-col-width', `${headerWidth}px`);
		set('--ps-header-width', `${headerWidth}px`);
		set('--ps-header-max-width', `${headerWidth}px`);
	} else {
		set('--ps-header-max-width', '100%');
	}

	const lineHeight = Number(theme.body_line_height);
	if (Number.isFinite(lineHeight) && lineHeight > 0) set('--ps-body-line-height', lineHeight);
	const paragraphLineHeight = Number(theme.paragraph_line_height);
	if (Number.isFinite(paragraphLineHeight) && paragraphLineHeight > 0) {
		set('--ps-paragraph-line-height', paragraphLineHeight);
	}

	const bodyWeight = Number(theme.body_font_weight);
	if (Number.isFinite(bodyWeight) && bodyWeight > 0) set('--ps-body-font-weight', bodyWeight);
	const headingWeight = Number(theme.heading_weight);
	if (Number.isFinite(headingWeight) && headingWeight > 0) set('--ps-heading-weight', headingWeight);
	const paragraphWeight = Number(theme.paragraph_weight);
	if (Number.isFinite(paragraphWeight) && paragraphWeight > 0) set('--ps-paragraph-weight', paragraphWeight);
	const menuWeight = Number(theme.menu_font_weight);
	if (Number.isFinite(menuWeight) && menuWeight > 0) set('--ps-menu-font-weight', menuWeight);
	const logoWeight = Number(theme.logo_weight);
	if (Number.isFinite(logoWeight) && logoWeight > 0) set('--ps-logo-weight', logoWeight);

	const headingLetterSpacing = Number(theme.heading_letter_spacing);
	if (Number.isFinite(headingLetterSpacing) && headingLetterSpacing !== 0) {
		set('--ps-heading-letter-spacing', `${headingLetterSpacing}px`);
	}
	set('--ps-heading-transform', theme.heading_transform || 'none');

	const menuLetterSpacing = Number(theme.menu_letter_spacing);
	if (Number.isFinite(menuLetterSpacing) && menuLetterSpacing !== 0) {
		set('--ps-menu-letter-spacing', `${menuLetterSpacing}px`);
	}

	set('--ps-menu-align', alignValue(theme.menu_align, 'flex-start'));
	set('--ps-menu-text-align', textAlignValue(theme.menu_align, 'left'));
	set('--ps-menu-align-mobile', alignValue(theme.menu_align_mobile, 'center'));
	set('--ps-menu-text-align-mobile', textAlignValue(theme.menu_align_mobile, 'center'));

	// Répartition et justification de l'en-tête
	if (theme.header_justify && theme.header_justify !== 'auto') {
		set('--ps-header-justify', theme.header_justify);
	}
	if (theme.header_align && theme.header_align !== 'auto') {
		set('--ps-header-align', theme.header_align);
		set(
			'--ps-header-align-grid',
			theme.header_align === 'flex-start'
				? 'start'
				: theme.header_align === 'flex-end'
					? 'end'
					: theme.header_align
		);
	}
	if (['left', 'center', 'right'].includes(theme.header_text_align)) {
		set('--ps-header-text-align', theme.header_text_align);
		set('--ps-header-text-align-mobile', theme.header_text_align);
	}
	const headerGap = Number(theme.header_gap);
	if (Number.isFinite(headerGap) && headerGap > 0) set('--ps-header-gap', `${headerGap}px`);

	// Disposition et répartition du menu (liste verticale, liste horizontale ou grille)
	const menuLayout =
		theme.menu_layout === 'row' || theme.menu_layout === 'grid' ? theme.menu_layout : 'list';
	if (menuLayout === 'grid') {
		set('--ps-menu-display', 'grid');
		set('--ps-menu-direction', 'row');
		set('--ps-menu-wrap', 'wrap');
	} else if (menuLayout === 'row') {
		set('--ps-menu-display', 'flex');
		set('--ps-menu-direction', 'row');
		set('--ps-menu-wrap', 'wrap');
	} else {
		set('--ps-menu-display', 'flex');
		set('--ps-menu-direction', 'column');
		set('--ps-menu-wrap', 'wrap');
	}
	const menuColumns = Math.max(1, Math.min(6, Math.round(Number(theme.menu_columns) || 2)));
	set('--ps-menu-columns', menuColumns);
	if (theme.menu_justify && theme.menu_justify !== 'auto') {
		set('--ps-menu-justify', theme.menu_justify);
	}

	// Listes à puces / blocs liste
	const listLayout = ['row', 'grid'].includes(theme.list_layout) ? theme.list_layout : 'list';
	if (listLayout === 'grid') {
		set('--ps-list-display', 'grid');
		set('--ps-list-direction', 'row');
		set('--ps-list-wrap', 'wrap');
	} else if (listLayout === 'row') {
		set('--ps-list-display', 'flex');
		set('--ps-list-direction', 'row');
		set('--ps-list-wrap', 'wrap');
	} else {
		set('--ps-list-display', 'flex');
		set('--ps-list-direction', 'column');
		set('--ps-list-wrap', 'nowrap');
	}
	set('--ps-list-columns', Math.max(1, Math.min(6, Math.round(Number(theme.list_columns) || 2))));
	if (theme.list_justify && theme.list_justify !== 'auto') set('--ps-list-justify', theme.list_justify);
	if (theme.list_align && theme.list_align !== 'auto') set('--ps-list-align', theme.list_align);
	if (theme.buttons_justify && theme.buttons_justify !== 'auto') {
		set('--ps-buttons-justify', theme.buttons_justify);
	}
	if (theme.buttons_align && theme.buttons_align !== 'auto') {
		set('--ps-buttons-align', theme.buttons_align);
	}

	// Galeries d'images
	const galleryLayout =
		theme.gallery_layout === 'grid' || theme.gallery_layout === 'list'
			? theme.gallery_layout
			: 'row';
	if (galleryLayout === 'grid') {
		set('--ps-gallery-display', 'grid');
		set('--ps-gallery-direction', 'row');
		set('--ps-gallery-wrap', 'wrap');
		set('--ps-gallery-item-flex', '0 0 auto');
		set('--ps-gallery-item-width', '100%');
	} else if (galleryLayout === 'list') {
		set('--ps-gallery-display', 'flex');
		set('--ps-gallery-direction', 'column');
		set('--ps-gallery-wrap', 'nowrap');
		set('--ps-gallery-item-flex', '0 0 auto');
		set('--ps-gallery-item-width', '100%');
	} else {
		set('--ps-gallery-display', 'flex');
		set('--ps-gallery-direction', 'row');
		set('--ps-gallery-wrap', 'nowrap');
		set('--ps-gallery-item-flex', '1 1 0');
		set('--ps-gallery-item-width', 'auto');
	}
	set('--ps-gallery-columns', Math.max(1, Math.min(6, Math.round(Number(theme.gallery_columns) || 2))));
	if (theme.gallery_justify && theme.gallery_justify !== 'auto') {
		set('--ps-gallery-justify', theme.gallery_justify);
	}
	if (theme.gallery_align && theme.gallery_align !== 'auto') {
		set('--ps-gallery-align', theme.gallery_align);
	}
	const galleryGap = Number(theme.gallery_gap);
	if (Number.isFinite(galleryGap) && galleryGap > 0) set('--ps-gallery-gap', `${galleryGap}px`);

	const opacity = Number(theme.objects_opacity);
	if (Number.isFinite(opacity)) set('--ps-objects-opacity', Math.max(0, Math.min(1, opacity)));
	const scale = Number(theme.objects_scale);
	if (Number.isFinite(scale) && scale > 0) set('--ps-objects-scale', Math.max(0.1, Math.min(3, scale)));
	const scrollbarWidth = Number(theme.scrollbar_width);
	if (Number.isFinite(scrollbarWidth) && scrollbarWidth > 0) set('--ps-scrollbar-width', `${scrollbarWidth}px`);

	set('--ps-font-display', fontStack(theme.font_display, 'ACaslon Pro'));
	set('--ps-font-body', fontStack(theme.font_body, 'ACaslon Pro'));
	set('--ps-font-accent', fontStack(theme.font_accent, 'Hurme Geometric Sans'));
	set('--ps-font-menu', fontStack(theme.font_menu, 'Marta'));

	const buttonBorderWidth = Number(theme.button_border_width);
	if (Number.isFinite(buttonBorderWidth) && buttonBorderWidth > 0) {
		set('--ps-button-border-width', `${buttonBorderWidth}px`);
	}
	const buttonTransition = Number(theme.button_transition);
	if (Number.isFinite(buttonTransition) && buttonTransition >= 0) {
		set('--ps-button-transition', `${buttonTransition}ms`);
	}
	set('--ps-button-transition-easing', theme.button_transition_easing || 'ease');

	// États normal / survol et dynamiques par type d'élément
	for (const type of ELEMENT_STATE_TYPES) {
		const stateConfig = theme.element_states?.[type] || {};
		const normal = stateConfig.normal || {};
		const hover = stateConfig.hover || {};
		const dyn = resolveDynamic(theme, normal.dynamic);
		const enabled = normal.animation_enabled !== false;
		set(`--ps-anim-${type}-duration`, `${enabled ? dyn.duration : 0}ms`);
		set(`--ps-anim-${type}-delay`, `${enabled ? dyn.delay : 0}ms`);
		set(`--ps-anim-${type}-stagger`, `${enabled ? dyn.stagger : 0}ms`);
		set(`--ps-anim-${type}-easing`, enabled ? dyn.easingCss : 'linear');
		for (const [stateName, state] of [
			['normal', normal],
			['hover', hover]
		]) {
			set(`--ps-state-${type}-${stateName}-tx`, `${Number(state.translate_x) || 0}px`);
			set(`--ps-state-${type}-${stateName}-ty`, `${Number(state.translate_y) || 0}px`);
			set(`--ps-state-${type}-${stateName}-scale`, Number(state.scale ?? 1) || 1);
			set(`--ps-state-${type}-${stateName}-rotate`, `${Number(state.rotate) || 0}deg`);
			set(`--ps-state-${type}-${stateName}-opacity`, Number(state.opacity ?? 1));
			const ls = Number(state.letter_spacing) || 0;
			if (ls !== 0) set(`--ps-state-${type}-${stateName}-ls`, `${ls}px`);
			const color = resolveColorValue(theme, state.color, '');
			if (color) set(`--ps-state-${type}-${stateName}-color`, color);
			const bg = resolveColorValue(theme, state.background, '');
			if (bg) set(`--ps-state-${type}-${stateName}-bg`, bg);
		}
	}

	return vars;
}

export function applyThemeVars(theme, root = null) {
	if (typeof document === 'undefined' && !root) return;
	const target = root || document.documentElement;
	if (!theme) return;
	const next = buildThemeVars(theme);
	for (const cssVar of ALL_THEME_VARS) {
		if (next[cssVar] !== undefined) target.style.setProperty(cssVar, next[cssVar]);
		else target.style.removeProperty(cssVar);
	}
}

export function themeStyleText(theme) {
	const vars = buildThemeVars(theme || {});
	const lines = Object.entries(vars).map(([name, value]) => `${name}:${value};`);
	// Spécificité supérieure à :root pour primer sur les valeurs par défaut de app.css.
	return `html:root{${lines.join('')}}`;
}

function mergeSite(published, drafts) {
	const out = structuredClone(published || {});
	for (const [key, value] of Object.entries(drafts || {})) {
		if (value === null || value === undefined) continue;
		if (Array.isArray(value)) {
			out[key] = structuredClone(value);
		} else if (typeof value === 'object') {
			out[key] = { ...(out[key] && typeof out[key] === 'object' ? out[key] : {}), ...structuredClone(value) };
		} else {
			out[key] = value;
		}
	}
	return out;
}

export async function startEditing(slug, publishedSite) {
	editor.loading = true;
	try {
		const res = await fetch(`/api/edit/state?slug=${encodeURIComponent(slug)}`);
		if (!res.ok) throw new Error('Impossible de charger les brouillons.');
		const state = await res.json();
		const record = state.page;
		const doc = record?.draft || record?.published || null;
		if (!doc) throw new Error('Page introuvable pour l’édition.');
		editor.slug = slug;
		editor.page = {
			slug,
			title: record.title || doc.title || slug,
			doc: structuredClone(doc)
		};
		editor.site = mergeSite(publishedSite, state.site);
		editor.dirty = false;
		editor.status = record?.draft ? 'Brouillon chargé' : 'Aucun brouillon';
		editor.active = true;
		applyThemeVars(editor.site.theme);
		ensureThemeFonts(editor.site.theme).catch(() => {});
	} catch (error) {
		toast(error.message || 'Erreur lors du chargement de l’éditeur.', 'error');
	} finally {
		editor.loading = false;
	}
}

export function stopEditing() {
	editor.active = false;
	editor.settingsOpen = false;
	editor.mediaOpen = false;
	editor.dirty = false;
	editor.page = null;
	editor.site = null;
	if (typeof document !== 'undefined') {
		const styleEl = document.getElementById('ps-theme-vars');
		if (styleEl) {
			// Re-apply the published theme by reloading the server stylesheet state.
			document.documentElement.removeAttribute('style');
		}
	}
}

export function touch(status = 'Modifications non enregistrées') {
	editor.dirty = true;
	editor.status = status;
}

export async function saveDraft() {
	if (!editor.page) return false;
	editor.saving = true;
	editor.status = 'Enregistrement…';
	try {
		const res = await fetch('/api/edit/draft', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				slug: editor.slug,
				doc: editor.page.doc,
				site: editor.site,
				title: editor.page.doc.title
			})
		});
		const data = await res.json().catch(() => null);
		if (!res.ok) throw new Error(data?.message || 'Enregistrement impossible.');
		editor.dirty = false;
		editor.status = 'Brouillon enregistré';
		toast('Brouillon enregistré.', 'success');
		return true;
	} catch (error) {
		editor.status = 'Erreur';
		toast(error.message, 'error');
		return false;
	} finally {
		editor.saving = false;
	}
}

export async function publishAll() {
	if (!editor.page) return false;
	editor.publishing = true;
	editor.status = 'Publication…';
	try {
		const res = await fetch('/api/edit/publish', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				slug: editor.slug,
				doc: editor.page.doc,
				site: editor.site,
				title: editor.page.doc.title
			})
		});
		const data = await res.json().catch(() => null);
		if (!res.ok) throw new Error(data?.message || 'Publication impossible.');
		editor.dirty = false;
		editor.status = 'Publié';
		toast('Modifications publiées.', 'success');
		return true;
	} catch (error) {
		editor.status = 'Erreur';
		toast(error.message, 'error');
		return false;
	} finally {
		editor.publishing = false;
	}
}

export async function loadMedia() {
	editor.mediaLoading = true;
	try {
		const res = await fetch('/api/edit/media');
		const data = await res.json().catch(() => null);
		if (!res.ok) throw new Error(data?.message || 'Médiathèque indisponible.');
		editor.media = data.items || [];
	} catch (error) {
		toast(error.message, 'error');
	} finally {
		editor.mediaLoading = false;
	}
}

export function openMedia(callback) {
	mediaCallback = callback;
	editor.mediaOpen = true;
	loadMedia();
}

export function chooseMedia(item) {
	if (mediaCallback) mediaCallback(item);
	editor.mediaOpen = false;
	mediaCallback = null;
}

export function closeMedia() {
	editor.mediaOpen = false;
	mediaCallback = null;
}

function injectFontStylesheet(url) {
	if (typeof document === 'undefined' || !url) return;
	if (document.querySelector(`link[data-ps-font="${url}"]`)) return;
	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = url;
	link.dataset.psFont = url;
	document.head.appendChild(link);
}

export async function ensureThemeFonts(theme, roleFilter = null) {
	if (typeof document === 'undefined' || !theme) return { ok: false };
	const ids = roleFilter
		? [theme[roleFilter]].filter(Boolean)
		: [theme.font_display, theme.font_body, theme.font_accent, theme.font_menu].filter(Boolean);
	const unique = [...new Set(ids)];
	if (!unique.length) return { ok: true, fonts: [] };
	const res = await fetch('/api/edit/fonts', {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ fonts: unique })
	});
	const data = await res.json().catch(() => null);
	if (!res.ok) throw new Error(data?.message || 'Téléchargement de la typo impossible.');
	for (const url of data.cssUrls || []) injectFontStylesheet(url);
	return data;
}

export async function uploadMedia(file, alt = '') {
	const data = new FormData();
	data.append('file', file);
	data.append('alt', alt || file.name);
	const res = await fetch('/api/edit/media', { method: 'POST', body: data });
	const payload = await res.json().catch(() => null);
	if (!res.ok) throw new Error(payload?.message || 'Téléversement impossible.');
	editor.media = [payload.record, ...editor.media];
	return payload.record;
}
