import { pbList } from '$server/pb.js';
import { getSiteSettings } from '$server/content.js';

export async function load({ locals }) {
	let appointments = [];
	let topics = [];
	try {
		const [res, site] = await Promise.all([
			pbList('appointments', { perPage: 500, sort: 'date,slot' }),
			getSiteSettings()
		]);
		appointments = res.items || [];
		topics = Array.isArray(site?.reservation?.topics) ? site.reservation.topics : [];
	} catch (error) {
		console.warn('[admin] chargement des rendez-vous impossible :', error?.message || error);
	}
	return {
		user: locals.user,
		appointments,
		topics
	};
}
