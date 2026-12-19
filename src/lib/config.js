import { env } from '$env/dynamic/public';
import { SLOTS, TOPICS } from '../../scripts/content-data.mjs';

export const SITE = {
	name: 'Patrimoine & Sérénité',
	email: 'georges.demarti@patrimoine-serenite.com',
	phone: '+33 6 66 83 86 01',
	address: 'Château de Pampelonne - Route des Plages, 83350 Ramatuelle',
	url: env.PUBLIC_SITE_URL || 'http://localhost:5200'
};

export const PB_URL = (env.PUBLIC_PB_URL || '/pb').replace(/\/$/, '');

export const HOME_SLUG = 'accueil';

export { SLOTS, TOPICS };

export const STATUS_LABELS = {
	pending: 'En attente',
	confirmed: 'Confirmé',
	cancelled: 'Annulé',
	completed: 'Terminé'
};

export const SLOT_LABELS = Object.fromEntries(SLOTS.map((slot) => [slot.value, slot.label]));

export const SOURCES = [
	{ value: 'contact', label: 'Formulaire de contact' },
	{ value: 'contact_booking', label: 'Formulaire de contact (rendez-vous)' },
	{ value: 'reservation', label: 'Formulaire de rendez-vous' },
	{ value: 'admin', label: 'Administration' }
];
