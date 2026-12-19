import { json } from '@sveltejs/kit';
import { pbCreate, pbDelete } from '$server/pb.js';
import { clientIp, hitRateLimit, rateLimit } from '$server/auth.js';
import { apiError } from '$server/api.js';
import { sendContactNotification } from '$server/email.js';
import { getSiteSettings } from '$server/content.js';
import { SLOTS, TOPICS } from '$lib/config.js';

const SLOT_LABELS = Object.fromEntries(SLOTS.map((slot) => [slot.value, slot.label]));
const SLOT_VALUES = SLOTS.map((slot) => slot.value);

function clean(value, max = 500) {
	return String(value ?? '').trim().slice(0, max);
}

function isEmail(value) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function todayIso() {
	const d = new Date();
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	return `${y}-${m}-${day}`;
}

function isDateString(value) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const d = new Date(`${value}T12:00:00`);
	return !Number.isNaN(d.getTime());
}

function dateLabel(value) {
	const d = new Date(`${value}T12:00:00`);
	return new Intl.DateTimeFormat('fr-FR', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(d);
}

function makeReference(date) {
	const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `RDV-${date.replace(/-/g, '')}-${suffix}`;
}

export async function POST({ request, getClientAddress }) {
	let messageRecord = null;
	try {
		const ip = clientIp(request, getClientAddress);
		const limit = rateLimit(`contact:${ip}`, 15, 60 * 60 * 1000);
		if (!limit.allowed) {
			return json(
				{ message: 'Trop de demandes envoyées. Merci de réessayer plus tard.' },
				{ status: 429 }
			);
		}

		const body = await request.json().catch(() => null);
		if (!body) return json({ message: 'Requête invalide.' }, { status: 400 });
		if (body.website) return json({ ok: true });

		const name = clean(body.name, 150);
		const firstname = clean(body.firstname, 150);
		const email = clean(body.email, 200).toLowerCase();
		const phone = clean(body.phone, 60);
		const company = clean(body.company, 200);
		const subject = clean(body.subject, 200) || "Demande d'informations";
		const message = clean(body.message, 6000);
		const source = clean(body.source, 40).toLowerCase() || 'contact';

		if (!name || !firstname || !email) {
			return json(
				{ message: 'Merci de renseigner votre nom, votre prénom et votre adresse e-mail.' },
				{ status: 400 }
			);
		}
		if (!isEmail(email)) {
			return json({ message: 'Adresse e-mail invalide.' }, { status: 400 });
		}

		const isBooking =
			source === 'reservation' ||
			source === 'contact_booking' ||
			subject === 'Prendre rendez-vous';

		if (isBooking && !phone) {
			return json({ message: 'Merci d’indiquer un numéro de téléphone pour le rendez-vous.' }, { status: 400 });
		}
		if (!isBooking && !message) {
			return json({ message: 'Merci de rédiger votre message.' }, { status: 400 });
		}
		if (message && message.length < 3) {
			return json({ message: 'Votre message est trop court.' }, { status: 400 });
		}

		const settings = await getSiteSettings();
		const allowedTopics = Array.isArray(settings?.reservation?.topics) && settings.reservation.topics.length
			? settings.reservation.topics
			: TOPICS;

		let booking = null;
		if (isBooking) {
			const date = clean(body.date, 10);
			const slot = clean(body.slot, 40);
			const topic = clean(body.topic, 160) || allowedTopics[0];

			if (!isDateString(date) || date < todayIso()) {
				return json({ message: 'Merci de choisir une date valide à venir.' }, { status: 400 });
			}
			if (date > addDaysIso(todayIso(), 365)) {
				return json({ message: 'Merci de choisir une date dans les 12 prochains mois.' }, { status: 400 });
			}
			if (!SLOT_VALUES.includes(slot)) {
				return json({ message: 'Merci de choisir un moment valide.' }, { status: 400 });
			}
			if (!allowedTopics.includes(topic)) {
				return json({ message: 'Merci de choisir un objet de rendez-vous valide.' }, { status: 400 });
			}

			booking = {
				date,
				slot,
				topic,
				reference: makeReference(date)
			};
		}

		const messageText = message || (booking ? `Demande de rendez-vous — ${booking.topic}` : '');
		messageRecord = await pbCreate('contact_messages', {
			name,
			firstname,
			email,
			phone,
			company,
			subject,
			message: messageText,
			status: 'new',
			source: isBooking ? 'reservation' : 'contact'
		});

		let appointment = null;
		if (booking) {
			try {
				appointment = await pbCreate('appointments', {
					reference: booking.reference,
					name,
					firstname,
					email,
					phone,
					company,
					topic: booking.topic,
					date: `${booking.date} 00:00:00.000Z`,
					slot: booking.slot,
					message,
					status: 'pending',
					admin_notes: '',
					source: source === 'reservation' ? 'reservation' : 'contact',
					contact_message: messageRecord.id
				});
			} catch (error) {
				// Évite un message orphelin si la création du rendez-vous échoue.
				await pbDelete('contact_messages', messageRecord.id).catch(() => {});
				throw error;
			}
		}

		hitRateLimit(`contact:${ip}`);

		sendContactNotification({
			name,
			firstname,
			company,
			email,
			phone,
			subject,
			message: messageText,
			appointment: booking
				? {
						reference: booking.reference,
						dateLabel: dateLabel(booking.date),
						slotLabel: SLOT_LABELS[booking.slot] || booking.slot,
						topic: booking.topic
					}
				: null
		}).catch(() => {});

		return json({
			ok: true,
			reference: booking?.reference || '',
			appointment: appointment
				? { id: appointment.id, reference: appointment.reference, status: appointment.status }
				: null
		});
	} catch (error) {
		return apiError(error);
	}
}

function addDaysIso(iso, days) {
	const d = new Date(`${iso}T12:00:00`);
	d.setDate(d.getDate() + days);
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	return `${y}-${m}-${day}`;
}
