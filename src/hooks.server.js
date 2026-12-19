import { redirect, json } from '@sveltejs/kit';
import { getSessionUser } from '$server/auth.js';
import { normalizeLocale } from '$lib/i18n.js';

const API_PREFIXES = ['/api/admin', '/api/edit'];

export async function handle({ event, resolve }) {
	const { pathname, search } = event.url;
	const user = getSessionUser(event.cookies);
	event.locals.user = user;

	if (API_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
		if (!user) {
			return json({ message: 'Authentification requise.' }, { status: 401 });
		}
	}

	if (pathname.startsWith('/admin') && !user) {
		throw redirect(303, `/auth/login?next=${encodeURIComponent(pathname + search)}`);
	}

	if (pathname === '/auth/login' && user) {
		throw redirect(303, '/admin');
	}

	const lang = normalizeLocale(event.cookies.get('ps_lang'));
	const response = await resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%ps_lang%', lang)
	});

	response.headers.set('x-content-type-options', 'nosniff');
	response.headers.set('x-frame-options', 'DENY');
	response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
	response.headers.set(
		'permissions-policy',
		'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
	);
	response.headers.set('cross-origin-opener-policy', 'same-origin');
	response.headers.set('x-permitted-cross-domain-policies', 'none');
	if (event.url.protocol === 'https:' || event.request.headers.get('x-forwarded-proto') === 'https') {
		response.headers.set('strict-transport-security', 'max-age=31536000; includeSubDomains');
	}
	// Les réponses non-HTML (API, sitemap, robots, médias, polices) reçoivent
	// aussi une CSP restrictive explicite.
	const contentType = response.headers.get('content-type') || '';
	if (!contentType.includes('text/html')) {
		response.headers.set(
			'content-security-policy',
			"default-src 'none'; img-src 'self' data: blob:; style-src 'unsafe-inline'; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
		);
	}
	return response;
}

export function handleError({ error, event, status, message }) {
	if (status !== 404) {
		console.error('[sveltekit]', event.url.pathname, status, error?.stack || error || message);
	}
	return {
		message: status === 404 ? 'Page introuvable' : 'Une erreur est survenue.'
	};
}
