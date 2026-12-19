import { json } from '@sveltejs/kit';
import { apiError } from '$server/api.js';
import { pbCreate, pbList } from '$server/pb.js';
import { invalidateContentCache } from '$server/content.js';

const RESERVED_SLUGS = new Set([
	'admin',
	'auth',
	'api',
	'pb',
	'media',
	'fonts',
	'images',
	'docs',
	'robots.txt',
	'sitemap.xml',
	'favicon.ico'
]);

function clean(value, max = 200) {
	return String(value ?? '').trim().slice(0, max);
}

function makeSlug(value) {
	return String(value || '')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 90);
}

export async function GET() {
	try {
		const res = await pbList('pages', { perPage: 300, sort: 'created' });
		return json({
			items: (res.items || []).map((item) => ({
				id: item.id,
				slug: item.slug,
				title: item.published?.title || item.title || item.slug,
				noindex: item.published?.seo?.robots === 'noindex'
			}))
		});
	} catch (error) {
		return apiError(error);
	}
}

export async function POST({ request }) {
	try {
		const body = await request.json().catch(() => null);
		if (!body) return json({ message: 'Requête invalide.' }, { status: 400 });

		const title = clean(body.title, 200);
		if (!title) return json({ message: 'Le titre de la page est obligatoire.' }, { status: 400 });

		const slug = makeSlug(body.slug || title);
		if (!slug) {
			return json({ message: 'Le nom de la page (slug) est invalide.' }, { status: 400 });
		}
		if (RESERVED_SLUGS.has(slug) || slug.startsWith('_')) {
			return json({ message: 'Ce nom de page est réservé.' }, { status: 400 });
		}

		const existing = await pbList('pages', {
			perPage: 1,
			filter: `slug = "${slug.replace(/"/g, '')}"`
		});
		if (existing.items?.length) {
			return json({ message: `Une page existe déjà avec l'adresse /${slug}.` }, { status: 409 });
		}

		// Une nouvelle page est créée avec un bandeau d'en-tête (H1 + image de
		// fond) pour que l'ouverture en édition soit immédiatement exploitable.
		const doc = {
			title,
			seo: { title: '', description: '', og_image: '', robots: 'index' },
			blocks: [
				{
					id: `hero-${Date.now().toString(36)}`,
					type: 'hero',
					title,
					subtitle: '',
					image: { src: '/images/hero-societe.jpg', alt: title }
				}
			]
		};
		const record = await pbCreate('pages', {
			title,
			slug,
			published: doc,
			draft: null
		});
		invalidateContentCache();
		return json({ ok: true, page: { id: record.id, slug, title } }, { status: 201 });
	} catch (error) {
		return apiError(error);
	}
}
