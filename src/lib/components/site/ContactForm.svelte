<script>
	import { page } from '$app/state';
	import { SLOTS, TOPICS } from '$lib/config.js';
	import { t } from '$lib/i18n.js';
	import { localeState } from '$lib/locale.svelte.js';

	let { showBooking = true } = $props();

	let name = $state('');
	let firstname = $state('');
	let company = $state('');
	let email = $state('');
	let phone = $state('');
	let subject = $state("Demande d'informations");
	let message = $state('');
	let date = $state('');
	let slot = $state('matin');
	let topic = $state('');
	let website = $state('');
	let sending = $state(false);
	let feedback = $state('');
	let feedbackType = $state('');
	let errors = $state({});

	const locale = $derived(localeState.code);
	const topics = $derived(page.data?.site?.reservation?.topics?.length ? page.data.site.reservation.topics : TOPICS);
	const isBooking = $derived(showBooking && subject === 'Prendre rendez-vous');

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
		if (isBooking) {
			if (!phone.trim()) next.phone = true;
			if (!date) next.date = true;
			if (!slot) next.slot = true;
			if (!topic) next.topic = true;
		} else if (!message.trim()) {
			next.message = true;
		}
		errors = next;
		return Object.keys(next).length === 0;
	}

	function resetForm() {
		name = '';
		firstname = '';
		company = '';
		email = '';
		phone = '';
		subject = "Demande d'informations";
		message = '';
		date = '';
		slot = 'matin';
		topic = '';
		errors = {};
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
					subject,
					message: message.trim(),
					date: isBooking ? date : '',
					slot: isBooking ? slot : '',
					topic: isBooking ? topic : '',
					source: isBooking ? 'contact_booking' : 'contact',
					website
				})
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				throw new Error(data?.message || t('form.error', locale));
			}
			feedbackType = 'sent';
			if (data?.reference) {
				feedback = t('form.sent_booking', locale, { ref: data.reference });
			} else {
				feedback = t('form.sent_message', locale);
			}
			resetForm();
		} catch (error) {
			feedbackType = 'error';
			feedback = error.message || t('form.error', locale);
		} finally {
			sending = false;
		}
	}
</script>

<form class="ps-form ps-contact-form" method="post" novalidate onsubmit={submit}>
	<div class="ps-form-grid">
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.name', locale)} *</span>
				<input
					type="text"
					name="name"
					autocomplete="family-name"
					placeholder={t('form.name', locale)}
					class:is-invalid={errors.name}
					bind:value={name}
				/>
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.firstname', locale)} *</span>
				<input
					type="text"
					name="firstname"
					autocomplete="given-name"
					placeholder={t('form.firstname', locale)}
					class:is-invalid={errors.firstname}
					bind:value={firstname}
				/>
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.company', locale)}</span>
				<input
					type="text"
					name="company"
					autocomplete="organization"
					placeholder={t('form.company', locale)}
					bind:value={company}
				/>
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.email', locale)} *</span>
				<input
					type="email"
					name="email"
					autocomplete="email"
					placeholder={t('form.email', locale)}
					class:is-invalid={errors.email}
					bind:value={email}
				/>
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.phone', locale)}{#if isBooking} *{/if}</span>
				<input
					type="tel"
					name="phone"
					autocomplete="tel"
					placeholder={t('form.phone', locale)}
					class:is-invalid={errors.phone}
					bind:value={phone}
				/>
			</label>
		</div>
		<div class="ps-form-field">
			<label>
				<span class="ps-form-label">{t('form.subject', locale)} *</span>
				<select name="subject" bind:value={subject}>
					<option value="Demande d'informations">{t('form.info_subject', locale)}</option>
					{#if showBooking}
						<option value="Prendre rendez-vous">{t('form.booking_subject', locale)}</option>
					{/if}
					<option value="Autre">{t('form.other_subject', locale)}</option>
				</select>
			</label>
		</div>

		{#if isBooking}
			<div class="ps-booking-fields">
				<div class="ps-form-field">
					<label>
						<span class="ps-form-label">{t('form.date', locale)} *</span>
						<input
							type="date"
							name="date"
							min={minDate}
							class:is-invalid={errors.date}
							bind:value={date}
						/>
					</label>
				</div>
				<div class="ps-form-field">
					<label>
						<span class="ps-form-label">{t('form.slot', locale)} *</span>
						<select name="slot" class:is-invalid={errors.slot} bind:value={slot}>
							{#each SLOTS as item}
								<option value={item.value}>{item.label}</option>
							{/each}
						</select>
					</label>
				</div>
				<div class="ps-form-field">
					<label>
						<span class="ps-form-label">{t('form.topic', locale)} *</span>
						<select name="topic" class:is-invalid={errors.topic} bind:value={topic}>
							<option value="">Choisir…</option>
							{#each topics as item}
								<option value={item}>{item}</option>
							{/each}
						</select>
					</label>
				</div>
			</div>
		{/if}

		<div class="ps-form-field ps-field-wide">
			<label>
				<span class="ps-form-label">{t('form.message', locale)}{#if isBooking} <span class="ps-optional">({t('form.message_optional', locale)})</span>{:else} *{/if}</span>
				<textarea
					name="message"
					rows="7"
					placeholder="Rédigez votre message"
					class:is-invalid={errors.message}
					bind:value={message}
				></textarea>
			</label>
		</div>
	</div>

	<div class="ps-form-actions">
		<button type="submit" class="ps-btn ps-submit" disabled={sending}>
			{sending ? t('form.sending', locale) : t('form.send', locale)}
		</button>
	</div>
	<input
		type="text"
		name="website"
		tabindex="-1"
		autocomplete="off"
		aria-hidden="true"
		style="position:absolute;left:-9999px;opacity:0;height:0;width:0"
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
