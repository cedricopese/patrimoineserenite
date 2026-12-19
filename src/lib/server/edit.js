import { DEFAULT_SITE_DATA } from '../../../scripts/content-data.mjs';

function cleanString(value, max = 5000) {
	return String(value ?? '')
		.replace(/\r\n/g, '\n')
		.replace(/\0/g, '')
		.replace(/[\u0001-\u0008\u000b\u000c\u000e-\u001f]/g, '')
		.slice(0, max);
}

function cleanUrl(value, fallback = '') {
	const str = cleanString(value, 900).trim();
	if (!str) return fallback;
	if (/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(str)) return str;
	if (/^[a-z0-9._/-]+$/i.test(str)) return `/${str.replace(/^\/+/, '')}`;
	return fallback;
}

function cleanBaseUrl(value, fallback = '') {
	const str = cleanString(value, 900).trim();
	if (!str) return fallback;
	if (/^https?:\/\//i.test(str)) return str.replace(/\/+$/, '');
	if (/^[a-z0-9.-]+\.[a-z]{2,}(?:\/.*)?$/i.test(str)) {
		return `https://${str}`.replace(/\/+$/, '');
	}
	return fallback;
}

function cleanHref(value, fallback = '#') {
	const str = cleanString(value, 900).trim();
	if (!str) return fallback;
	if (/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(str)) return str;
	if (/^[a-z0-9._/-]+$/i.test(str)) return `/${str.replace(/^\/+/, '')}`;
	return fallback;
}

function cleanColor(value, fallback = '#000000') {
	const str = cleanString(value, 80).trim();
	if (!str) return '';
	if (/^palette:[a-z0-9_-]+$/i.test(str)) return str.toLowerCase();
	if (/^#[0-9a-f]{3,8}$/i.test(str)) return str;
	if (/^(rgb|hsl)a?\([\d\s.,%/+-]+\)$/i.test(str)) return str;
	if (/^[a-z]{3,20}$/i.test(str)) return str;
	return fallback;
}

function cleanBool(value, fallback = false) {
	if (typeof value === 'boolean') return value;
	if (value === 'true' || value === 1 || value === '1' || value === 'yes') return true;
	if (value === 'false' || value === 0 || value === '0' || value === 'no') return false;
	return fallback;
}

function cleanNumber(value, min, max, fallback = 0) {
	const num = Number(value);
	if (!Number.isFinite(num)) return fallback;
	return Math.max(min, Math.min(max, num));
}

function cleanEnum(value, allowed, fallback) {
	return allowed.includes(value) ? value : fallback;
}

const BLEND_MODES = [
	'normal',
	'multiply',
	'screen',
	'overlay',
	'darken',
	'lighten',
	'color-dodge',
	'color-burn',
	'hard-light',
	'soft-light',
	'difference',
	'exclusion',
	'hue',
	'saturation',
	'color',
	'luminosity'
];

const DYNAMIC_EASINGS = ['fluid', 'soft', 'natural', 'linear', 'stop3', 'stop6', 'stop12'];
const HARMONY_MODES = ['analogous', 'complementary', 'split', 'triadic', 'tetradic', 'square'];
const HALO_PRESETS = ['chrome', 'prism', 'gold', 'opal', 'glacier', 'shatter'];
const HALO_SPECTRUMS = ['full', 'warm', 'cool', 'pearl'];
const HALO_FILTERS = ['none', 'ascii', 'dither'];
const ELEMENT_TYPES = ['menu', 'heading', 'paragraph', 'link'];
const TONES = ['white', 'cream', 'blue', 'grey'];
const ALIGNS = ['center', 'left'];

const ESSENTIAL_PALETTE = DEFAULT_SITE_DATA.theme.theme_colors;
const ESSENTIAL_PALETTE_IDS = new Set(ESSENTIAL_PALETTE.map((item) => item.id));

const THEME_COLOR_KEYS = [
	'text_color',
	'background_color',
	'heading_color',
	'paragraph_color',
	'link_color',
	'link_hover_color',
	'link_underline',
	'footer_bg',
	'footer_color',
	'form_bg',
	'header_bg',
	'header_text_color',
	'logo_hover_color',
	'menu_color',
	'menu_hover_color',
	'menu_hover_bg',
	'menu_item_bg',
	'button_bg',
	'button_color',
	'button_hover_bg',
	'button_hover_color',
	'button_border_color',
	'button_hover_border_color',
	'input_bg',
	'input_border_color',
	'input_text_color',
	'scrollbar_color'
];

const THEME_NUMBER_KEYS = {
	site_fixed_width: [320, 2400],
	header_fixed_width: [180, 2400],
	site_padding_x: [0, 400],
	site_padding_x_mobile: [0, 300],
	site_padding_top: [0, 400],
	site_padding_bottom: [0, 400],
	main_gap: [0, 600],
	header_padding_x: [0, 400],
	header_padding_y: [0, 400],
	logo_font_size: [0, 200],
	logo_weight: [100, 900],
	menu_width: [0, 700],
	menu_gap: [0, 200],
	menu_font_size: [0, 120],
	menu_font_weight: [100, 900],
	menu_letter_spacing: [-10, 30],
	menu_item_padding_x: [0, 100],
	menu_item_padding_y: [0, 100],
	menu_item_radius: [0, 100],
	body_font_size: [0, 80],
	body_line_height: [0, 3],
	body_font_weight: [100, 900],
	heading_weight: [0, 900],
	heading_letter_spacing: [-20, 40],
	h1_font_size: [0, 300],
	h2_font_size: [0, 200],
	h3_font_size: [0, 150],
	paragraph_font_size: [0, 80],
	paragraph_line_height: [0, 3],
	paragraph_weight: [100, 900],
	footer_font_size: [0, 60],
	button_font_size: [0, 80],
	button_padding_x: [0, 120],
	button_padding_y: [0, 120],
	button_border_width: [0, 20],
	button_transition: [0, 2000],
	image_radius: [0, 300],
	objects_opacity: [0, 1],
	objects_scale: [0.1, 3],
	parallax_speed_1: [0, 0.95],
	parallax_speed_2: [0, 0.95],
	parallax_speed_3: [0, 0.95],
	parallax_speed_4: [0, 0.95],
	rolly_ease: [0.02, 0.6],
	rolly_mouse_multiplier: [0.2, 4],
	rolly_touch_multiplier: [0.2, 4],
	scrollbar_width: [4, 40],
	scrollbar_hover_width: [4, 60],
	header_gap: [0, 200],
	menu_columns: [1, 6],
	list_columns: [1, 6],
	gallery_columns: [1, 6],
	gallery_gap: [0, 80]
};

const JUSTIFY_VALUES = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'];
const ALIGN_VALUES = ['flex-start', 'center', 'flex-end', 'stretch'];

const THEME_ENUM_KEYS = {
	site_width_mode: ['full', 'fixed'],
	header_width_mode: ['full', 'fixed', 'auto'],
	header_layout: ['row', 'grid', 'list'],
	header_justify: ['auto', ...JUSTIFY_VALUES],
	header_align: ['auto', ...ALIGN_VALUES],
	header_text_align: ['auto', 'left', 'center', 'right'],
	menu_align: ['left', 'center', 'right'],
	menu_align_mobile: ['left', 'center', 'right'],
	menu_layout: ['list', 'row', 'grid'],
	menu_justify: ['auto', ...JUSTIFY_VALUES],
	list_layout: ['list', 'row', 'grid'],
	list_justify: ['auto', ...JUSTIFY_VALUES],
	list_align: ['auto', ...ALIGN_VALUES],
	buttons_justify: ['auto', ...JUSTIFY_VALUES],
	buttons_align: ['auto', ...ALIGN_VALUES],
	gallery_layout: ['row', 'grid', 'list'],
	gallery_justify: ['auto', ...JUSTIFY_VALUES],
	gallery_align: ['auto', ...ALIGN_VALUES],
	heading_transform: ['none', 'uppercase', 'lowercase', 'capitalize'],
	button_transition_easing: [
		'ease',
		'ease-in-out',
		'linear',
		'cubic-bezier(0.16, 1, 0.3, 1)',
		'cubic-bezier(0.33, 1, 0.68, 1)'
	]
};

const THEME_FONT_KEYS = ['font_display', 'font_body', 'font_accent', 'font_menu'];

function sanitizeState(state, isNormal = false, dynamicIds = []) {
	const out = {};
	if (isNormal) {
		out.animation_enabled = cleanBool(state.animation_enabled, true);
		const dynamic = cleanString(state.dynamic, 80).trim();
		out.dynamic = dynamicIds.includes(dynamic) ? dynamic : dynamicIds[0] || 'fluid';
	}
	out.color = 'color' in state ? cleanColor(state.color, '') : '';
	out.background = 'background' in state ? cleanColor(state.background, '') : '';
	out.translate_x = cleanNumber(state.translate_x, -500, 500, 0);
	out.translate_y = cleanNumber(state.translate_y, -500, 500, 0);
	out.scale = cleanNumber(state.scale, 0.1, 5, 1);
	out.rotate = cleanNumber(state.rotate, -360, 360, 0);
	out.opacity = cleanNumber(state.opacity, 0, 1, 1);
	out.letter_spacing = cleanNumber(state.letter_spacing, -20, 100, 0);
	return out;
}

function sanitizeTheme(input) {
	const theme = {};
	for (const key of THEME_COLOR_KEYS) {
		if (key in input) theme[key] = cleanColor(input[key], '');
	}

	// Palette : les couleurs essentielles sont protégées (toujours présentes,
	// nom canonique), les couleurs personnalisées sont libres.
	const seen = new Set();
	const colors = [];
	if (Array.isArray(input.theme_colors)) {
		for (let index = 0; index < input.theme_colors.length && colors.length < 48; index += 1) {
			const item = input.theme_colors[index];
			if (!item || typeof item !== 'object') continue;
			let id = cleanString(item.id, 60)
				.toLowerCase()
				.replace(/[^a-z0-9_-]+/g, '-')
				.replace(/^-+|-+$/g, '');
			if (!id) id = `perso-${index + 1}`;
			while (seen.has(id)) id = `${id}-${index + 1}`;
			seen.add(id);
			const canonical = ESSENTIAL_PALETTE.find((entry) => entry.id === id);
			colors.push({
				id,
				name: canonical ? canonical.name : cleanString(item.name, 80) || id,
				value: cleanColor(item.value, '#000000') || '#000000'
			});
		}
	}
	for (const essential of ESSENTIAL_PALETTE) {
		if (!seen.has(essential.id)) colors.unshift({ ...essential });
	}
	theme.theme_colors = colors;

	let dynamics = [];
	if (Array.isArray(input.motion_dynamics)) {
		const ids = new Set();
		for (let index = 0; index < input.motion_dynamics.length && dynamics.length < 30; index += 1) {
			const item = input.motion_dynamics[index];
			if (!item || typeof item !== 'object') continue;
			let id =
				cleanString(item.id, 60)
					.toLowerCase()
					.replace(/[^a-z0-9_-]+/g, '-')
					.replace(/^-+|-+$/g, '') || `dyn-${index + 1}`;
			while (ids.has(id)) id = `${id}-${index + 1}`;
			ids.add(id);
			dynamics.push({
				id,
				name: cleanString(item.name, 80) || `Dynamique ${index + 1}`,
				duration: Math.round(cleanNumber(item.duration, 40, 6000, 500)),
				delay: Math.round(cleanNumber(item.delay, 0, 3000, 0)),
				stagger: Math.round(cleanNumber(item.stagger, 0, 2000, 80)),
				easing: cleanEnum(item.easing, DYNAMIC_EASINGS, 'fluid')
			});
		}
	}
	if (!dynamics.length) dynamics = structuredClone(DEFAULT_SITE_DATA.theme.motion_dynamics);
	theme.motion_dynamics = dynamics;
	const dynamicIds = dynamics.map((item) => item.id);

	if (input.element_states && typeof input.element_states === 'object') {
		const states = {};
		for (const type of ELEMENT_TYPES) {
			const source = input.element_states[type];
			if (!source || typeof source !== 'object') continue;
			states[type] = {
				normal: sanitizeState(source.normal && typeof source.normal === 'object' ? source.normal : {}, true, dynamicIds),
				hover: sanitizeState(source.hover && typeof source.hover === 'object' ? source.hover : {}, false)
			};
		}
		if (Object.keys(states).length) theme.element_states = states;
	}

	if (input.page_animation && typeof input.page_animation === 'object') {
		const pa = input.page_animation;
		const dynamic = cleanString(pa.dynamic, 60) || dynamicIds[0] || 'fluid';
		theme.page_animation = {
			enabled: cleanBool(pa.enabled, true),
			dynamic: dynamicIds.includes(dynamic) ? dynamic : dynamicIds[0] || 'fluid',
			header_duration: Math.round(cleanNumber(pa.header_duration, 100, 4000, 900)),
			header_stagger: Math.round(cleanNumber(pa.header_stagger, 0, 1000, 140)),
			background_delay: Math.round(cleanNumber(pa.background_delay, 0, 2000, 180)),
			background_stagger: Math.round(cleanNumber(pa.background_stagger, 0, 1000, 90))
		};
	}

	if (input.logo_animation && typeof input.logo_animation === 'object') {
		const la = input.logo_animation;
		const dynamic = cleanString(la.dynamic, 60) || dynamicIds[0] || 'fluid';
		theme.logo_animation = {
			hover_enabled: cleanBool(la.hover_enabled, false),
			dynamic: dynamicIds.includes(dynamic) ? dynamic : dynamicIds[0] || 'fluid',
			colors_per_letter: Math.round(cleanNumber(la.colors_per_letter, 2, 12, 4)),
			harmony: cleanEnum(la.harmony, HARMONY_MODES, 'analogous'),
			rotation_amplitude: cleanNumber(la.rotation_amplitude, 0, 360, 8),
			vertical_amplitude: cleanNumber(la.vertical_amplitude, 0, 200, 4),
			base_color: cleanColor(la.base_color, 'palette:accent') || 'palette:accent',
			auto_enabled: cleanBool(la.auto_enabled, false),
			auto_mode: la.auto_mode === 'irregular' ? 'irregular' : 'regular',
			auto_interval: cleanNumber(la.auto_interval, 1, 300, 8),
			auto_interval_min: cleanNumber(la.auto_interval_min, 1, 300, 4),
			auto_interval_max: cleanNumber(la.auto_interval_max, 1, 300, 12)
		};
	}

	if (input.image_halo && typeof input.image_halo === 'object') {
		const h = input.image_halo;
		theme.image_halo = {
			enabled: cleanBool(h.enabled, false),
			blend_mode: cleanEnum(h.blend_mode, BLEND_MODES, 'overlay'),
			preset: cleanEnum(h.preset, HALO_PRESETS, 'gold'),
			color: cleanColor(h.color, 'palette:primary') || 'palette:primary',
			metal_color: cleanColor(h.metal_color, 'palette:accent') || 'palette:accent',
			spectrum: cleanEnum(h.spectrum, HALO_SPECTRUMS, 'warm'),
			tile_size: cleanNumber(h.tile_size, 0.2, 6, 1.25),
			gap: cleanNumber(h.gap, 0, 0.6, 0.08),
			roundness: cleanNumber(h.roundness, 0, 1, 0.15),
			bevel: cleanNumber(h.bevel, 0, 1, 0.35),
			rotation: cleanNumber(h.rotation, -180, 180, 0),
			scatter: cleanNumber(h.scatter, 0, 1, 0.15),
			tilt: cleanNumber(h.tilt, 0, 2, 0.2),
			swirl: cleanNumber(h.swirl, 0, 5, 0.9),
			ripple: cleanNumber(h.ripple, 0, 3, 0.5),
			bands: cleanNumber(h.bands, 0.3, 3, 1.2),
			softness: cleanNumber(h.softness, 0, 1, 0.5),
			intensity: cleanNumber(h.intensity, 0, 4, 1.1),
			saturation: cleanNumber(h.saturation, 0, 1.5, 0.6),
			glitter: cleanNumber(h.glitter, 0, 1, 0.5),
			sheen: cleanNumber(h.sheen, 0, 2, 0.7),
			grain: cleanNumber(h.grain, 0, 1, 0.06),
			speed: cleanNumber(h.speed, 0, 5, 0.45),
			variation: cleanNumber(h.variation, 0, 1000, 0),
			filter: cleanEnum(h.filter, HALO_FILTERS, 'none'),
			filter_size: cleanNumber(h.filter_size, 0.5, 4, 1),
			fade: cleanNumber(h.fade, 0, 1, 0),
			opacity: cleanNumber(h.opacity, 0, 1, 0.85),
			intro: cleanBool(h.intro, true),
			mouse_interaction: cleanBool(h.mouse_interaction, true),
			mouse_strength: cleanNumber(h.mouse_strength, 0, 3, 1),
			mouse_radius: cleanNumber(h.mouse_radius, 0.05, 1, 0.25),
			flip_on_click: cleanBool(h.flip_on_click, true),
			light_mode: cleanBool(h.light_mode, false),
			paused: cleanBool(h.paused, false),
			dpr: cleanNumber(h.dpr, 0.5, 2, 1.5),
			fade_duration: Math.round(cleanNumber(h.fade_duration, 0, 3000, 350))
		};
	}

	for (const [key, [min, max]] of Object.entries(THEME_NUMBER_KEYS)) {
		if (!(key in input)) continue;
		const num = Number(input[key]);
		if (!Number.isFinite(num)) continue;
		theme[key] = Math.max(min, Math.min(max, num));
	}
	for (const [key, allowed] of Object.entries(THEME_ENUM_KEYS)) {
		if (allowed.includes(input[key])) theme[key] = input[key];
	}
	if (theme.header_width_mode === 'auto') theme.header_width_mode = 'full';
	if ('radius' in input) {
		const radius = cleanString(input.radius, 40).trim();
		if (radius && (/^\d+(\.\d+)?(px|rem|em|%)$/i.test(radius) || radius === '0')) theme.radius = radius;
	}
	for (const key of THEME_FONT_KEYS) {
		if (!(key in input)) continue;
		const value = cleanString(input[key], 120).trim();
		if (/^[a-z]+:[a-z0-9 .'-]+$/i.test(value)) theme[key] = value;
	}
	return theme;
}

function cleanImage(image) {
	if (!image || typeof image !== 'object') return null;
	const src = cleanUrl(image.src, '');
	if (!src) return null;
	return { src, alt: cleanString(image.alt, 300) };
}

function cleanStrings(list, maxItems = 100, maxLength = 5000) {
	if (!Array.isArray(list)) return [];
	return list.slice(0, maxItems).map((item) => cleanString(item, maxLength));
}

function cleanImages(list, maxItems = 40) {
	if (!Array.isArray(list)) return [];
	return list
		.slice(0, maxItems)
		.map(cleanImage)
		.filter((image) => image && image.src);
}

function cleanParts(parts, maxParts = 80) {
	if (!Array.isArray(parts)) return [];
	const out = [];
	for (const part of parts.slice(0, maxParts)) {
		if (!part || typeof part !== 'object') continue;
		if (part.type === 'list') {
			out.push({ type: 'list', items: cleanStrings(part.items, 60, 2000) });
		} else if (part.type === 'p') {
			out.push({ type: 'p', text: cleanString(part.text, 5000) });
		}
	}
	return out;
}

function cleanColumn(column) {
	const col = column && typeof column === 'object' ? column : {};
	return {
		heading: cleanString(col.heading, 300),
		show_separators: cleanBool(col.show_separators, true),
		align: cleanEnum(col.align, ALIGNS, 'center'),
		parts: cleanParts(col.parts)
	};
}

function cleanCta(cta) {
	if (!cta || typeof cta !== 'object') return null;
	const label = cleanString(cta.label, 120);
	const href = cleanHref(cta.href, '#');
	if (!label) return null;
	return { label, href };
}

function cleanBlock(block) {
	if (!block || typeof block !== 'object') return null;
	const type = cleanString(block.type, 40);
	if (!['hero', 'section', 'columns', 'list', 'profile', 'faq', 'gallery', 'contact', 'reservation'].includes(type)) {
		return null;
	}
	const id =
		cleanString(block.id, 80)
			.replace(/[^a-z0-9_-]+/gi, '-')
			.replace(/^-+|-+$/g, '') || `${type}-${Math.random().toString(36).slice(2, 8)}`;
	const base = { id, type };

	switch (type) {
		case 'hero':
			return {
				...base,
				title: cleanString(block.title, 500),
				subtitle: cleanString(block.subtitle, 500),
				image: cleanImage(block.image)
			};
		case 'section':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				show_heading: cleanBool(block.show_heading, true),
				show_separators: cleanBool(block.show_separators, true),
				tone: cleanEnum(block.tone, TONES, 'white'),
				align: cleanEnum(block.align, ALIGNS, 'center'),
				media_side: cleanEnum(block.media_side, ['right', 'left', 'none'], 'none'),
				parts: cleanParts(block.parts),
				cta: cleanCta(block.cta),
				image: cleanImage(block.image)
			};
		case 'columns':
			return {
				...base,
				tone: cleanEnum(block.tone, TONES, 'white'),
				left: cleanColumn(block.left),
				right: cleanColumn(block.right)
			};
		case 'list':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				tone: cleanEnum(block.tone, TONES, 'blue'),
				show_separators: cleanBool(block.show_separators, false),
				items: cleanStrings(block.items, 100, 3000),
				files: (Array.isArray(block.files) ? block.files : [])
					.slice(0, 50)
					.map((file) => ({
						label: cleanString(file?.label, 300),
						href: cleanUrl(file?.href, '')
					}))
					.filter((file) => file.label && file.href),
				note: cleanString(block.note, 3000)
			};
		case 'profile':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				role: cleanString(block.role, 200),
				paragraphs: cleanStrings(block.paragraphs),
				image: cleanImage(block.image),
				subsections: (Array.isArray(block.subsections) ? block.subsections : [])
					.slice(0, 30)
					.map((sub) => ({
						heading: cleanString(sub?.heading, 300),
						paragraphs: cleanStrings(sub?.paragraphs)
					}))
			};
		case 'faq':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				items: (Array.isArray(block.items) ? block.items : []).slice(0, 100).map((item) => ({
					question: cleanString(item?.question, 1000),
					answer: cleanString(item?.answer, 5000)
				}))
			};
		case 'gallery':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				full_width: cleanBool(block.full_width, false),
				images: cleanImages(block.images, 60)
			};
		case 'contact':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				text: cleanString(block.text, 3000),
				show_booking: cleanBool(block.show_booking, true)
			};
		case 'reservation':
			return {
				...base,
				heading: cleanString(block.heading, 300),
				text: cleanString(block.text, 3000),
				note: cleanString(block.note, 3000)
			};
		default:
			return null;
	}
}

export function sanitizeDoc(doc) {
	if (!doc || typeof doc !== 'object') throw new Error('Document invalide.');
	const out = {
		title: cleanString(doc.title, 300),
		blocks: (Array.isArray(doc.blocks) ? doc.blocks : []).slice(0, 80).map(cleanBlock).filter(Boolean)
	};
	if (doc.seo && typeof doc.seo === 'object') {
		out.seo = {
			title: cleanString(doc.seo.title, 200),
			description: cleanString(doc.seo.description, 500),
			og_image: cleanUrl(doc.seo.og_image, ''),
			robots: doc.seo.robots === 'noindex' ? 'noindex' : 'index'
		};
	}
	return out;
}

export function sanitizeSite(site) {
	if (!site || typeof site !== 'object') return null;
	const out = {};

	if (site.identity && typeof site.identity === 'object') {
		const identity = {};
		for (const [key, value] of Object.entries(site.identity).slice(0, 80)) {
			if (!/^[a-z_]+$/i.test(key)) continue;
			if (key.endsWith('_href')) identity[key] = cleanUrl(value, '/');
			else identity[key] = cleanString(value, 1000);
		}
		out.identity = identity;
	}

	if (site.theme && typeof site.theme === 'object') {
		out.theme = sanitizeTheme(site.theme);
	}

	if (Array.isArray(site.navigation)) {
		out.navigation = site.navigation.slice(0, 20).map((item) => ({
			label: cleanString(item?.label, 120),
			href: cleanHref(item?.href, '#')
		}));
	}

	if (site.reservation && typeof site.reservation === 'object') {
		out.reservation = {
			intro: cleanString(site.reservation.intro, 3000),
			note: cleanString(site.reservation.note, 3000),
			topics: cleanStrings(site.reservation.topics, 40, 160).filter(Boolean),
			success_message: cleanString(site.reservation.success_message, 1000)
		};
	}

	if (site.seo && typeof site.seo === 'object') {
		const s = site.seo;
		const locale = cleanString(s.locale, 20);
		const businessTypes = [
			'LocalBusiness',
			'ProfessionalService',
			'Organization',
			'FinancialService',
			'LegalService',
			'Store',
			'ArtGallery'
		];
		const gtm = cleanString(s.gtm_id, 60).trim().toUpperCase();
		const sameAs = cleanString(s.same_as, 1000)
			.split(/\r?\n/)
			.map((line) => line.trim())
			.filter((line) => /^https?:\/\/[^\s]+$/i.test(line))
			.slice(0, 20)
			.join('\n');
		out.seo = {
			site_name: cleanString(s.site_name, 160),
			title_template: cleanString(s.title_template, 200),
			default_title: cleanString(s.default_title, 200),
			description: cleanString(s.description, 1000),
			keywords: cleanString(s.keywords, 1000),
			canonical_base: cleanBaseUrl(s.canonical_base, ''),
			og_image: cleanUrl(s.og_image, ''),
			twitter_handle: cleanString(s.twitter_handle, 80).replace(/[^A-Za-z0-9_@]/g, '').slice(0, 50),
			robots_index: cleanBool(s.robots_index, true),
			google_verification: cleanString(s.google_verification, 200).replace(/[^A-Za-z0-9_-]/g, ''),
			bing_verification: cleanString(s.bing_verification, 200).replace(/[^A-Za-z0-9_-]/g, ''),
			gtm_id: /^GTM-[A-Z0-9]+$/.test(gtm) ? gtm : '',
			theme_color: cleanColor(s.theme_color, 'palette:primary') || 'palette:primary',
			business_type: businessTypes.includes(s.business_type) ? s.business_type : 'ProfessionalService',
			price_range: cleanString(s.price_range, 60),
			street_address: cleanString(s.street_address, 200),
			postal_code: cleanString(s.postal_code, 30),
			city: cleanString(s.city, 120),
			region: cleanString(s.region, 120),
			country: cleanString(s.country, 10).toUpperCase(),
			opening_hours: cleanString(s.opening_hours, 300),
			same_as: sameAs,
			locale: /^[a-z]{2}_[A-Z]{2}$/.test(locale) ? locale : 'fr_FR',
			author: cleanString(s.author, 120)
		};
	}

	return out;
}
