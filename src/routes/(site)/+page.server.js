import { getPage } from '$server/content.js';
import { HOME_SLUG } from '$lib/config.js';

export async function load() {
	const page = await getPage(HOME_SLUG);
	return { page };
}
