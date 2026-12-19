import { getSiteSettings, listPages } from '$server/content.js';

function escapeXml(value) {
	return String(value ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export async function GET({ url }) {
	const [site, pages] = await Promise.all([getSiteSettings(), listPages()]);
	const seo = site.seo || {};
	const configuredBase = String(seo.canonical_base || '').trim().replace(/\/+$/, '');
	const base = configuredBase || url.origin.replace(/\/+$/, '');
	const today = new Date().toISOString().slice(0, 10);

	const homePage = pages.find((page) => page?.slug === 'accueil');
	const entries = homePage?.noindex
		? []
		: [{ loc: `${base}/`, changefreq: 'weekly', priority: '1.0' }];
	const seen = new Set(['/']);
	for (const page of pages) {
		if (!page?.slug || page.slug === 'accueil' || page.noindex) continue;
		const path = `/${String(page.slug).replace(/^\/+/, '')}`;
		if (seen.has(path)) continue;
		seen.add(path);
		entries.push({
			loc: `${base}${path}`,
			changefreq: 'monthly',
			priority: ['notre-societe', 'notre-offre', 'nos-agrements-et-diplomes', 'contact'].includes(
				page.slug
			)
				? '0.8'
				: '0.6'
		});
	}

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
	.map(
		(entry) => `	<url>
		<loc>${escapeXml(entry.loc)}</loc>
		<lastmod>${today}</lastmod>
		<changefreq>${entry.changefreq}</changefreq>
		<priority>${entry.priority}</priority>
	</url>`
	)
	.join('\n')}
</urlset>
`;
	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'public, max-age=3600'
		}
	});
}
