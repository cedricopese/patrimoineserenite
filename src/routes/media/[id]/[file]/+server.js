import { pbRequest } from '$server/pb.js';

/**
 * Sert les fichiers téléversés de la collection `media` sans exposer
 * PocketBase au navigateur. La collection `media` reste verrouillée
 * (règles superuser) : le serveur SvelteKit lit le fichier avec son jeton
 * administrateur puis le transmet avec un cache immutable.
 */
export async function GET({ params }) {
	const id = String(params.id || '');
	const file = String(params.file || '');
	if (!/^[a-z0-9]{8,40}$/i.test(id) || !/^[a-z0-9._-]+$/i.test(file) || file.includes('..')) {
		return new Response('Introuvable', { status: 404 });
	}
	try {
		const res = await pbRequest(`/api/files/media/${id}/${encodeURIComponent(file)}`, {
			raw: true,
			auth: true
		});
		if (!res.ok) return new Response('Introuvable', { status: 404 });
		const headers = new Headers();
		headers.set('content-type', res.headers.get('content-type') || 'application/octet-stream');
		headers.set('cache-control', 'public, max-age=31536000, immutable');
		headers.set('x-content-type-options', 'nosniff');
		const length = res.headers.get('content-length');
		if (length) headers.set('content-length', length);
		const disposition = res.headers.get('content-disposition');
		if (disposition) headers.set('content-disposition', disposition);
		return new Response(res.body, { status: 200, headers });
	} catch {
		return new Response('Introuvable', { status: 404 });
	}
}
