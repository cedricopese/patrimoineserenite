<script>
	import { page } from '$app/state';
	import { SLOTS, TOPICS } from '$lib/config.js';
	import { t } from '$lib/i18n.js';
	import { localeState } from '$lib/locale.svelte.js';

	const locale = $derived(localeState.code);
	const topics = $derived(page.data?.site?.reservation?.topics?.length ? page.data.site.reservation.topics : TOPICS);

	let name = $state('');
	let firstname = $state('');
	let company = $state('');
	let email = $state('');
	let phone = $state('');
	let topic = $state('');
	let date = $state('');
	let slot = $state('matin');
	let message = $state('');
	let website = $state('');
	let sending = $state(false);
	let feedback = $state('');
	let feedbackType = $state('');
	let errors = $state({});

	const minDate = (() => {
		const d = new Date();
		const y = d.getFullYear();
		const m = String(d.getMonth() + 1).padStart(2, '0');
		const day = String(d.getDate()).padStart(2, '0');
		return `${y}-${m}-${day}`;
	})();

	function validate() {
		const next = {};
		if (!name.trim()) next.name = true;
		if (!firstname.trim()) next.firstname = true;
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = true;
		if (!phone.trim()) next.phone = true;
		if (!topic) next.topic = true;
		if (!date) next.date = true;
		if (!slot) next.slot = true;
		errors = next;
		return Object.keys(next).length === 0;
	}

	async function submit(event) {
		event.preventDefault();
		feedback = '';
		feedbackType = '';
		if (!validate()) {
			feedback = t('form.required', locale);
			feedbackType = 'error';
			return;
		}
		if (website) return;

		sending = true;
		try {
			const res = await fetch('/api/public/contact', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({
					name: name.trim(),
					firstname: firstname.trim(),
					company: company.trim(),
					email: email.trim(),
					phone: phone.trim(),
					subject: 'Prendre rendez-vous',
					message: message.trim(),
					date,
					slot,
					topic,
					source: 'reservation',
					website
				})
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) throw new Error(data?.message || t('form.error', locale));
			feedbackType = 'sent';
			feedback = t('form.sent_booking', locale, { ref: data?.reference || '' });
			name = '';
			firstname = '';
			company = '';
			email = '';
			phone = '';
			topic = '';
			date = '';
			slot = 'matin';
			message = '';
			errors = {};
		} catch (error) {
			feedbackType = 'error';
			feedback = error.message || t('form.error', locale);
		} finally {
			sending = false;
		}
	}
</script>

<form class="ps-form ps-reservation-form" method="post" novalidate onsubmit={submit}>
	<div class="ps-form-grid">
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.name', locale)} *</span>
				<input type="text" autocomplete="family-name" placeholder={t('form.name', locale)} class:is-invalid={errors.name} bind:value={name} />
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.firstname', locale)} *</span>
				<input type="text" autocomplete="given-name" placeholder={t('form.firstname', locale)} class:is-invalid={errors.firstname} bind:value={firstname} />
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.email', locale)} *</span>
				<input type="email" autocomplete="email" placeholder={t('form.email', locale)} class:is-invalid={errors.email} bind:value={email} />
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.phone', locale)} *</span>
				<input type="tel" autocomplete="tel" placeholder={t('form.phone', locale)} class:is-invalid={errors.phone} bind:value={phone} />
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.company', locale)}</span>
				<input type="text" autocomplete="organization" placeholder={t('form.company', locale)} bind:value={company} />
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.topic', locale)} *</span>
				<select class:is-invalid={errors.topic} bind:value={topic}>
					<option value="">Choisir…</option>
					{#each topics as item}
						<option value={item}>{item}</option>
					{/each}
				</select>
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.date', locale)} *</span>
				<input type="date" min={minDate} class:is-invalid={errors.date} bind:value={date} />
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.slot', locale)} *</span>
				<select class:is-invalid={errors.slot} bind:value={slot}>
					{#each SLOTS as item}
						<option value={item.value}>{item.label}</option>
					{/each}
				</select>
			</label>
		</div>
		<div class="ps-form-field ps-field-wide">
			<label>
				<span class="ps-form-label">{t('form.message_optional', locale)}</span>
				<textarea rows="5" placeholder="Précisions sur votre demande" bind:value={message}></textarea>
			</label>
		</div>
	</div>
	<div class="ps-form-actions">
		<button type="submit" class="ps-btn ps-submit" disabled={sending}>
			{sending ? t('form.sending', locale) : t('form.submit_booking', locale)}
		</button>
	</div>
	<input
		type="text"
		name="website"
		tabindex="-1"
		autocomplete="off"
		aria-hidden="true"
		style="position:absolute;left:-9999px;opacity:0;height:0;width:666px"
		bind:value={website}
	/>
	<div
		class="ps-form-status {feedbackType === 'sent' ? 'is-sent' : feedbackType === 'error' ? 'is-error' : ''}"
		role="status"
		aria-live="polite"
	>
		{feedback}
	</div>
</form>
