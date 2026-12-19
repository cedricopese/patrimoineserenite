import { browser } from '$app/environment';
import { DEFAULT_LOCALE, localeInfo, normalizeLocale } from '$lib/i18n.js';

export const localeState = $state({ code: DEFAULT_LOCALE });

export function syncLocale(value) {
	localeState.code = normalizeLocale(value);
}

export function applyLocale(value) {
	const code = normalizeLocale(value);
	localeState.code = code;
	if (!browser) return;
	const info = localeInfo(code);
	// Cookie lisible côté serveur (hooks + layout) pour l'attribut <html lang>
	// et, à terme, la sélection de la version traduite des contenus.
	document.cookie = `ps_lang=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax`;
	document.documentElement.lang = info.htmlLang;
	document.documentElement.dataset.locale = code;
	window.dispatchEvent(new CustomEvent('ps:locale-change', { detail: { locale: code } }));
}
