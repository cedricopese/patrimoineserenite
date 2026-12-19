import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({ out: 'build' }),
		alias: {
			$components: 'src/lib/components',
			$server: 'src/lib/server'
		},
		csp: {
			mode: 'auto',
			directives: {
				'default-src': ['self'],
				'img-src': ['self', 'data:', 'blob:', 'https:'],
				'style-src': ['self', 'unsafe-inline'],
				'font-src': ['self', 'data:'],
				// Google Tag Manager n'est chargé que si un ID GTM est configuré
				// dans l'onglet SEO ; la CSP l'autorise pour ce cas.
				'script-src': ['self', 'unsafe-inline', 'https://www.googletagmanager.com'],
				'connect-src': ['self', 'https://www.googletagmanager.com', 'https://www.google-analytics.com', 'https://region1.google-analytics.com'],
				'frame-src': ['self', 'https://www.googletagmanager.com'],
				'frame-ancestors': ['none'],
				'base-uri': ['self'],
				'form-action': ['self']
			}
		}
	}
};

export default config;
