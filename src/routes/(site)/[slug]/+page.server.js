import { error, redirect } from '@sveltejs/kit';
import { getPage } from '$server/content.js';
import { HOME_SLUG } from '$lib/config.js';

export async function load({ params }) {
	const slug = String(params.slug || '').trim().toLowerCase();
	if (slug === HOME_SLUG) throw redirect(301, '/');
	const page = await getPage(slug);
	if (!page) throw error(404, 'Page introuvable');
	return { page };
}
