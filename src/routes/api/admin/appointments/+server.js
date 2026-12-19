import { json } from '@sveltejs/kit';
import { apiError } from '$server/api.js';
import { pbCreate } from '$server/pb.js';
import { SLOTS, TOPICS } from '$lib/config.js';

const STATUSES = ['pending', 'confirmed', 'cancelled', 'completed'];
const SLOT_VALUES = SLOTS.map((slot) => slot.value);

function clean(value, max = 500) {
	return String(value ?? '').trim().slice(0, max);
}

function dateForPb(value) {
	const str = clean(value, 10);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return '';
	const d = new Date(`${str}T12:00:00`);
	if (Number.isNaN(d.getTime())) return '';
	return `${str} 00:00:00.000Z`;
}

function makeReference(date) {
	const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `RDV-${date.replace(/-/g, '')}-${suffix}`;
}

function subjectLine(topic, company) {
	return [topic, company].filter(Boolean).join(' — ');
}

export async function POST({ request }) {
	try {
		const body = await request.json().catch(() => null);
		if (!body) return json({ message: 'Requête invalide.' }, { status: 400 });

		const name = clean(body.name, 150);
		const firstname = clean(body.firstname, 150);
		const email = clean(body.email, 200).toLowerCase();
		const phone = clean(body.phone, 60);
		const company = clean(body.company, 200);
		const topic = clean(body.topic, 160) || TOPICS[0];
		const date = clean(body.date, 10);
		const slot = SLOT_VALUES.includes(body.slot) ? body.slot : 'matin';
		const status = STATUSES.includes(body.status) ? body.status : 'pending';
		const message = clean(body.message, 5000);
		const admin_notes = clean(body.admin_notes, 5000);

		if (!name || !firstname || !email || !phone) {
			return json({ message: 'Nom, prénom, e-mail et téléphone sont obligatoires.' }, { status: 400 });
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
			return json({ message: 'Adresse e-mail invalide.' }, { status: 400 });
		}
		const pbDate = dateForPb(date);
		if (!pbDate) {
			return json({ message: 'Date invalide.' }, { status: 400 });
		}

		const record = await pbCreate('appointments', {
			reference: makeReference(date),
			name,
			firstname,
			email,
			phone,
			company,
			topic,
			date: pbDate,
			slot,
			message,
			status,
			admin_notes,
			source: 'admin'
		});
		return json({ ok: true, record }, { status: 201 });
	} catch (error) {
		return apiError(error);
	}
}
