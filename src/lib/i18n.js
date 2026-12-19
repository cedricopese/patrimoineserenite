/**
 * Préparation multilingue.
 *
 * Le site est prêt à être traduit sans l'être encore : les langues sont
 * déclarées ici, le choix se fait via le sélecteur de drapeaux de l'en-tête
 * (cookie `ps_lang`, attribut <html lang> côté serveur) et tous les libellés
 * d'interface passent par `t()`. Le contenu éditorial reste servi en français
 * (version publiée) tant que des traductions ne sont pas ajoutées ; les
 * libellés non traduits retombent automatiquement sur le français.
 */
export const DEFAULT_LOCALE = 'fr';

export const LOCALES = [
	{ code: 'fr', htmlLang: 'fr', label: 'Français', short: 'FR', flag: '/images/flags/fr.svg' },
	{ code: 'en', htmlLang: 'en', label: 'English', short: 'EN', flag: '/images/flags/en.svg' },
	{ code: 'es', htmlLang: 'es', label: 'Español', short: 'ES', flag: '/images/flags/es.svg' },
	{ code: 'ru', htmlLang: 'ru', label: 'Русский', short: 'RU', flag: '/images/flags/ru.svg' }
];

export const LOCALE_CODES = LOCALES.map((item) => item.code);

export function normalizeLocale(value) {
	const code = String(value || '')
		.trim()
		.toLowerCase()
		.slice(0, 2);
	return LOCALE_CODES.includes(code) ? code : DEFAULT_LOCALE;
}

export function localeInfo(value) {
	const code = normalizeLocale(value);
	return LOCALES.find((item) => item.code === code) || LOCALES[0];
}

const MESSAGES = {
	fr: {
		'lang.switch': 'Changer de langue',
		'form.name': 'Nom',
		'form.firstname': 'Prénom',
		'form.company': 'Société',
		'form.email': 'Adresse e-mail',
		'form.phone': 'Téléphone',
		'form.subject': 'Sujet',
		'form.message': 'Message',
		'form.date': 'Date souhaitée',
		'form.slot': 'Moment souhaité',
		'form.topic': 'Objet du rendez-vous',
		'form.send': 'Envoyer',
		'form.sending': 'Envoi.',
		'form.booking_subject': 'Prendre rendez-vous',
		'form.info_subject': "Demande d'informations",
		'form.other_subject': 'Autre',
		'form.required': 'Merci de remplir correctement tous les champs obligatoires.',
		'form.sent_message':
			'Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.',
		'form.sent_booking':
			'Votre demande de rendez-vous est enregistrée sous la référence {ref}. Nous vous confirmerons le créneau rapidement.',
		'form.error': "Une erreur est survenue lors de l'envoi. Merci de réessayer.",
		'form.booking_title': 'Demande de rendez-vous',
		'form.booking_text':
			'Choisissez la date et le moment qui vous conviennent : nous vous confirmons le créneau par e-mail ou par téléphone.',
		'form.booking_note':
			'Les champs marqués d’un astérisque (*) sont obligatoires.',
		'form.submit_booking': 'Demander le rendez-vous',
		'form.message_optional': 'Message (facultatif)',
		'form.privacy': 'Vos informations restent confidentielles et ne sont jamais transmises à des tiers.',
		'error.notfound.title': 'Page introuvable',
		'error.notfound.text':
			"La page demandée n'existe pas ou a été déplacée. Retournez à l'accueil pour poursuivre votre visite.",
		'error.notfound.back': "Retour à l'accueil"
	}
	// Les traductions en / es / ru seront ajoutées ici ; en attendant, les
	// libellés retombent sur le français.
};

export function t(key, locale = DEFAULT_LOCALE, vars = {}) {
	const code = normalizeLocale(locale);
	const dict = MESSAGES[code] || MESSAGES.fr;
	let value = dict[key] ?? MESSAGES.fr[key] ?? key;
	for (const [name, replacement] of Object.entries(vars)) {
		value = value.replaceAll(`{${name}}`, String(replacement));
	}
	return value;
}
