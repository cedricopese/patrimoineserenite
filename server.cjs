/**
 * Point d'entrée Passenger pour le site SvelteKit Patrimoine & Sérénité.
 */
const path = require('node:path');

try {
	require('dotenv').config({ path: path.join(__dirname, '.env') });
} catch {
	// dotenv est optionnel ; les variables peuvent être fournies par Passenger.
}

process.env.ORIGIN ||= 'https://patrimoineserenite.ynicos.com';
process.env.PUBLIC_SITE_URL ||= process.env.ORIGIN;
process.env.PUBLIC_PB_URL ||= '/pb';
process.env.PB_URL ||= `${process.env.ORIGIN}/pb`;
process.env.PROTOCOL_HEADER ||= 'x-forwarded-proto';
process.env.HOST_HEADER ||= 'x-forwarded-host';
process.env.BODY_SIZE_LIMIT ||= '26214400';

import('./build/index.js').catch((error) => {
	console.error('[patrimoine-serenite] démarrage impossible', error);
	process.exit(1);
});
