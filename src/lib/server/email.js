import nodemailer from 'nodemailer';
import { env } from '$env/dynamic/private';

function esc(value) {
	return String(value ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function transport() {
	const host = env.SMTP_HOST;
	if (!host) return null;
	const port = Number(env.SMTP_PORT || 465);
	const secure = String(env.SMTP_SECURE || 'true') !== 'false';
	return nodemailer.createTransport({
		host,
		port,
		secure,
		auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS || '' } : undefined
	});
}

export async function sendContactNotification({
	name,
	firstname,
	company,
	email,
	phone,
	subject,
	message,
	appointment = null
}) {
	const t = transport();
	if (!t) {
		console.info('[mail] SMTP non configuré - notification non envoyée.');
		return { sent: false };
	}
	const from = env.MAIL_FROM || 'Patrimoine & Sérénité <contact@patrimoine-serenite.com>';
	const to = env.MAIL_TO || 'georges.demarti@patrimoine-serenite.com';
	const fullName = `${firstname || ''} ${name || ''}`.trim();

	const rows = [
		`<p><strong>Nom :</strong> ${esc(fullName)}</p>`,
		company ? `<p><strong>Société :</strong> ${esc(company)}</p>` : '',
		`<p><strong>E-mail :</strong> ${esc(email)}</p>`,
		phone ? `<p><strong>Téléphone :</strong> ${esc(phone)}</p>` : '',
		`<p><strong>Objet :</strong> ${esc(subject)}</p>`
	].filter(Boolean);
	if (appointment) {
		rows.push(
			`<p><strong>Rendez-vous demandé :</strong> ${esc(appointment.dateLabel)} - ${esc(appointment.slotLabel)}</p>`,
			`<p><strong>Objet du rendez-vous :</strong> ${esc(appointment.topic)}</p>`,
			`<p><strong>Référence :</strong> ${esc(appointment.reference)}</p>`
		);
	}
	rows.push(`<p><strong>Message :</strong></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`);

	const html = `<html><head><meta charset="utf-8"></head><body>${rows.join('')}</body></html>`;
	const subjectLine = appointment
		? `[Patrimoine & Sérénité] Demande de rendez-vous - ${fullName}`
		: `[Patrimoine & Sérénité] ${subject}`;

	try {
		await t.sendMail({
			from,
			to,
			replyTo: email,
			subject: subjectLine,
			html
		});
		if (email) {
			const copyHtml = `<html><head><meta charset="utf-8"></head><body>
				<p>Bonjour ${esc(firstname || name)},</p>
				<p>Nous avons bien reçu votre message et vous répondrons dans les plus brefs délais.</p>
				${appointment ? `<p>Votre demande de rendez-vous du <strong>${esc(appointment.dateLabel)}</strong> (${esc(appointment.slotLabel)}) est enregistrée sous la référence <strong>${esc(appointment.reference)}</strong>. Nous vous confirmerons le créneau rapidement.</p>` : ''}
				<p><strong>Votre message :</strong><br>${esc(message).replace(/\n/g, '<br>')}</p>
				<p>Cordialement,<br>Patrimoine & Sérénité<br>Château de Pampelonne - Route des Plages, 83350 Ramatuelle<br>+33 6 66 83 86 01</p>
			</body></html>`;
			await t.sendMail({
				from,
				to: email,
				replyTo: to,
				subject: 'Votre message - Patrimoine & Sérénité',
				html: copyHtml
			});
		}
		return { sent: true };
	} catch (error) {
		console.error('[mail] échec envoi :', error?.message || error);
		return { sent: false, error: error?.message };
	}
}
