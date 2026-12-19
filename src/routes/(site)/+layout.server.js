import { getSiteSettings } from '$server/content.js';
import { getSessionUser } from '$server/auth.js';
import { getThemeFontAssets } from '$server/fonts.js';
import { normalizeLocale } from '$lib/i18n.js';

export async function load({ cookies }) {
	const site = await getSiteSettings();
	const session = getSessionUser(cookies);
	const locale = normalizeLocale(cookies.get('ps_lang'));
	const themeFonts = await getThemeFontAssets(site.theme).catch((error) => {
		console.warn('[fonts] typographies indisponibles :', error?.message || error);
		return { cssUrls: [], preloads: [], local: false };
	});
	return {
		site,
		themeFonts,
		locale,
		user: session ? { email: session.email, name: session.name, role: session.role } : null
	};
}
