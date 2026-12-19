import { json } from '@sveltejs/kit';
import { apiError } from '$server/api.js';
import { pbDelete, pbGetOne, pbUpdate } from '$server/pb.js';
import { SLOTS } from '$lib/config.js';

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

export async function PATCH({ params, request }) {
	try {
		const body = await request.json().catch(() => null);
		if (!body) return json({ message: 'Requête invalide.' }, { status: 400 });

		const current = await pbGetOne('appointments', params.id);
		if (!current) return json({ message: 'Rendez-vous introuvable.' }, { status: 404 });

		const data = {};
		if (body.name !== undefined) data.name = clean(body.name, 150);
		if (body.firstname !== undefined) data.firstname = clean(body.firstname, 150);
		if (body.email !== undefined) {
			const email = clean(body.email, 200).toLowerCase();
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
				return json({ message: 'Adresse e-mail invalide.' }, { status: 400 });
			}
			data.email = email;
		}
		if (body.phone !== undefined) data.phone = clean(body.phone, 60);
		if (body.company !== undefined) data.company = clean(body.company, 200);
		if (body.topic !== undefined) data.topic = clean(body.topic, 160);
		if (body.date !== undefined) {
			const pbDate = dateForPb(body.date);
			if (!pbDate) return json({ message: 'Date invalide.' }, { status: 400 });
			data.date = pbDate;
		}
		if (body.slot !== undefined) {
			if (!SLOT_VALUES.includes(body.slot)) return json({ message: 'Moment invalide.' }, { status: 400 });
			data.slot = body.slot;
		}
		if (body.status !== undefined) {
			if (!STATUSES.includes(body.status)) {
				return json({ message: 'Statut invalide.' }, { status: 400 });
			}
			data.status = body.status;
		}
		if (body.message !== undefined) data.message = clean(body.message, 5000);
		if (body.admin_notes !== undefined) data.admin_notes = clean(body.admin_notes, 5000);

		if (data.name === '' || data.firstname === '' || data.email === '' || data.phone === '') {
			return json({ message: 'Nom, prénom, e-mail et téléphone sont obligatoires.' }, { status: 400 });
		}

		const record = await pbUpdate('appointments', params.id, data);
		return json({ ok: true, record });
	} catch (error) {
		return apiError(error);
	}
}

export async function DELETE({ params }) {
	try {
		await pbDelete('appointments', params.id);
		return json({ ok: true });
	} catch (error) {
		return apiError(error);
	}
}
