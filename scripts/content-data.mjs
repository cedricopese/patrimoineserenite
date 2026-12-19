// Contenus et thème par défaut du site Patrimoine & Sérénité.
// Ce fichier alimente le seed PocketBase (scripts/pb-seed.mjs), les réglages
// de secours côté serveur et les valeurs par défaut du panneau de réglages.

export const SLOTS = [
	{ value: 'matin', label: 'Matin (9h - 12h)' },
	{ value: 'apresmidi', label: 'Après-midi (14h - 18h)' },
	{ value: 'soir', label: 'Fin de journée (18h - 20h)' }
];

export const TOPICS = [
	'Bilan patrimonial',
	'Conseil en investissement',
	'Gestion de patrimoine',
	'Assurance & prévoyance',
	'Immobilier',
	'Transmission & succession',
	'Autre demande'
];

export const FAQ_ITEMS = [
	{
		question: 'Comment se déroule le premier rendez-vous ?',
		answer:
			"Le premier entretien est un temps d'écoute et d'analyse : nous faisons connaissance, étudions votre situation personnelle, professionnelle et fiscale, puis définissons ensemble vos objectifs."
	},
	{
		question: 'Intervenez-vous auprès des entreprises et des dirigeants ?',
		answer:
			'Oui. Nous accompagnons les entreprises dans leurs choix financiers et juridiques (levée de fonds, fusion-acquisition, transmission, assurance homme-clé) ainsi que les dirigeants dans la structuration et la protection de leur patrimoine professionnel et personnel.'
	},
	{
		question: 'Comment êtes-vous rémunérés ?',
		answer:
			"Notre rémunération se compose d'honoraires et/ou de commissions de distribution perçues par nos partenaires selon nos accords commerciaux, dans le respect de la directive européenne MIF2."
	},
	{
		question: 'Avec quels partenaires travaillez-vous ?',
		answer:
			'Nous travaillons avec des avocats, notaires, experts-comptables et commissaires aux comptes ainsi qu’avec une sélection d’établissements financiers et d’assurance de premier plan.'
	}
];

export const DEFAULT_SITE_DATA = {
	identity: {
		logo_line1: 'Patrimoine',
		logo_line2: '& Sérénité',
		tagline: 'Conseil en gestion de patrimoine indépendant',
		author_prefix: '',
		author_name: 'Georges Demarti',
		author_href: '/notre-societe',
		director_role: 'Président',
		address_line1: "Château de Pampelonne - Route des Plages",
		address_line2: '83350 Ramatuelle',
		phone_label: 'Mobile :',
		phone: '+33 6 66 83 86 01',
		phone_href: 'tel:+33666838601',
		email: 'georges.demarti@patrimoine-serenite.com',
		footer_baseline: 'Expertise, Transparence et Confidentialité',
		footer_copyright: '© 2024 Patrimoine & Sérénité',
		footer_legal_1:
			'Ce site est hébergé par OVH SAS, 2 rue Kellermann - 59100 Roubaix - France',
		footer_legal_2: 'Directeur de la publication et de la rédaction : Georges DEMARTI',
		footer_mentions_label: 'Mentions légales',
		footer_mentions_href: '/mentions-legales',
		footer_credit_label: 'helloynicos',
		footer_credit_href: 'https://www.helloynicos.com',
		page_title: 'Patrimoine & Sérénité'
	},
	theme: {
		// Palette de couleurs du thème : chaque réglage peut pointer vers
		// palette:<id> ou utiliser une couleur HSLA personnalisée.
		theme_colors: [
			{ id: 'text', name: 'Texte', value: '#464646' },
			{ id: 'background', name: 'Fond', value: '#ffffff' },
			{ id: 'heading', name: 'Titres', value: '#2f446d' },
			{ id: 'link', name: 'Liens', value: '#2f446d' },
			{ id: 'accent', name: 'Or / surbrillance', value: '#dab787' },
			{ id: 'primary', name: 'Bleu principal', value: '#2f446d' },
			{ id: 'button', name: 'Bouton', value: '#8dbf8c' },
			{ id: 'button-text', name: 'Texte bouton', value: '#ffffff' },
			{ id: 'hover', name: 'Survol', value: '#dab787' },
			{ id: 'nav', name: 'Liens du menu', value: '#c1bdbb' },
			{ id: 'input-bg', name: 'Fond champs', value: '#ffffff' },
			{ id: 'input-border', name: 'Bordure champs', value: '#dab787' },
			{ id: 'input-text', name: 'Texte champs', value: '#8a8a8a' },
			{ id: 'scrollbar', name: 'Scrollbar', value: '#dab787' },
			{ id: 'muted', name: 'Texte secondaire', value: '#b7b3b1' },
			{ id: 'section-grey', name: 'Fond gris clair', value: '#dcdcdc' }
		],
		// Couleurs générales
		text_color: 'palette:text',
		background_color: 'palette:background',
		heading_color: 'palette:heading',
		paragraph_color: '',
		link_color: 'palette:link',
		link_hover_color: 'palette:accent',
		link_underline: 'palette:accent',
		footer_bg: 'palette:primary',
		footer_color: 'palette:background',
		form_bg: '',
		header_bg: '',
		header_text_color: '',
		logo_hover_color: 'palette:accent',
		menu_color: 'palette:nav',
		menu_hover_color: 'palette:accent',
		menu_hover_bg: '',
		menu_item_bg: '',
		// Mise en page générale
		site_width_mode: 'full',
		site_fixed_width: 1200,
		site_padding_x: 0,
		site_padding_x_mobile: 0,
		site_padding_top: 0,
		site_padding_bottom: 0,
		main_gap: 0,
		// Répartition des listes et galeries
		list_layout: 'list',
		list_columns: 2,
		list_justify: 'auto',
		list_align: 'auto',
		buttons_justify: 'auto',
		buttons_align: 'auto',
		gallery_layout: 'grid',
		gallery_columns: 3,
		gallery_justify: 'auto',
		gallery_align: 'auto',
		gallery_gap: 0,
		// En-tête et menu
		header_width_mode: 'full',
		header_fixed_width: 1200,
		header_padding_x: 0,
		header_padding_y: 0,
		header_layout: 'row',
		header_justify: 'auto',
		header_align: 'auto',
		header_text_align: 'auto',
		header_gap: 0,
		logo_font_size: 0,
		logo_weight: 400,
		menu_width: 0,
		menu_gap: 0,
		menu_font_size: 0,
		menu_font_weight: 400,
		menu_letter_spacing: 0,
		menu_align: 'right',
		menu_align_mobile: 'center',
		menu_layout: 'row',
		menu_columns: 2,
		menu_justify: 'auto',
		menu_item_padding_x: 0,
		menu_item_padding_y: 0,
		menu_item_radius: 0,
		// Typographie
		font_display: 'legacy:ACaslon Pro',
		font_body: 'legacy:ACaslon Pro',
		font_accent: 'legacy:Hurme Geometric Sans',
		font_menu: 'legacy:Marta',
		body_font_size: 16,
		body_line_height: 0,
		body_font_weight: 400,
		heading_weight: 400,
		heading_letter_spacing: 0,
		heading_transform: 'uppercase',
		h1_font_size: 0,
		h2_font_size: 0,
		h3_font_size: 0,
		paragraph_font_size: 0,
		paragraph_line_height: 0,
		paragraph_weight: 400,
		footer_font_size: 0,
		// Boutons, images, formulaires
		button_bg: 'palette:button',
		button_color: 'palette:button-text',
		button_hover_bg: 'palette:hover',
		button_hover_color: 'palette:heading',
		button_border_width: 0,
		button_border_color: 'palette:button',
		button_hover_border_color: 'palette:hover',
		button_transition: 300,
		button_transition_easing: 'cubic-bezier(0.33, 1, 0.68, 1)',
		button_font_size: 0,
		button_padding_x: 0,
		button_padding_y: 0,
		radius: '0px',
		image_radius: 0,
		input_bg: 'palette:input-bg',
		input_border_color: 'palette:input-border',
		input_text_color: 'palette:input-text',
		// Objets décoratifs et parallaxe
		objects_opacity: 0.12,
		objects_scale: 1,
		parallax_speed_1: 0.18,
		parallax_speed_2: 0.32,
		parallax_speed_3: 0.12,
		parallax_speed_4: 0.24,
		// Scroll Rolly
		rolly_ease: 0.12,
		rolly_mouse_multiplier: 1,
		rolly_touch_multiplier: 1.7,
		scrollbar_width: 10,
		scrollbar_hover_width: 20,
		scrollbar_color: 'palette:scrollbar',
		// Dynamiques d'animations (durée, délai, stagger, easing)
		motion_dynamics: [
			{ id: 'fluid', name: 'Fluide', duration: 560, delay: 0, stagger: 65, easing: 'fluid' },
			{ id: 'soft', name: 'Doux', duration: 440, delay: 0, stagger: 55, easing: 'soft' },
			{ id: 'natural', name: 'Naturel', duration: 520, delay: 30, stagger: 70, easing: 'natural' },
			{ id: 'stop', name: 'Stop motion', duration: 640, delay: 0, stagger: 90, easing: 'stop6' }
		],
		// États normal / survol des éléments (menu, titres, paragraphes, liens)
		element_states: {
			menu: {
				normal: { animation_enabled: true, dynamic: 'fluid', color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 },
				hover: { color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 }
			},
			heading: {
				normal: { animation_enabled: true, dynamic: 'fluid', color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 },
				hover: { color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 }
			},
			paragraph: {
				normal: { animation_enabled: true, dynamic: 'fluid', color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 },
				hover: { color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 }
			},
			link: {
				normal: { animation_enabled: true, dynamic: 'fluid', color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 },
				hover: { color: '', background: '', translate_x: 0, translate_y: 0, scale: 1, rotate: 0, opacity: 1, letter_spacing: 0 }
			}
		},
		// Animation d'entrée de page
		page_animation: {
			enabled: true,
			dynamic: 'fluid',
			header_duration: 760,
			header_stagger: 105,
			background_delay: 140,
			background_stagger: 75
		},
		// Animation du logo au survol / automatique (désactivée par défaut,
		// pour conserver le rendu historique).
		logo_animation: {
			hover_enabled: false,
			dynamic: 'soft',
			colors_per_letter: 4,
			harmony: 'analogous',
			rotation_amplitude: 8,
			vertical_amplitude: 4,
			base_color: 'palette:accent',
			auto_enabled: false,
			auto_mode: 'regular',
			auto_interval: 8,
			auto_interval_min: 4,
			auto_interval_max: 12
		},
		// Effet Halo Mosaic sur les images (désactivé par défaut)
		image_halo: {
			enabled: false,
			blend_mode: 'overlay',
			preset: 'gold',
			color: 'palette:primary',
			metal_color: 'palette:accent',
			spectrum: 'warm',
			tile_size: 1.25,
			gap: 0.08,
			roundness: 0.15,
			bevel: 0.35,
			rotation: 0,
			scatter: 0.15,
			tilt: 0.2,
			swirl: 0.9,
			ripple: 0.5,
			bands: 1.2,
			softness: 0.5,
			intensity: 1.1,
			saturation: 0.6,
			glitter: 0.5,
			sheen: 0.7,
			grain: 0.06,
			speed: 0.45,
			variation: 0,
			filter: 'none',
			filter_size: 1,
			fade: 0,
			opacity: 0.85,
			intro: true,
			mouse_interaction: true,
			mouse_strength: 1,
			mouse_radius: 0.25,
			flip_on_click: true,
			light_mode: false,
			paused: false,
			dpr: 1.5,
			fade_duration: 350
		}
	},
	navigation: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Notre société', href: '/notre-societe' },
		{ label: 'Notre offre', href: '/notre-offre' },
		{ label: 'Nos agréments et diplômes', href: '/nos-agrements-et-diplomes' },
		{ label: 'Contact', href: '/contact' }
	],
	reservation: {
		intro:
			'Prenez rendez-vous avec un conseiller Patrimoine & Sérénité en choisissant la date et le moment qui vous conviennent.',
		note:
			'Nous vous confirmons le rendez-vous par e-mail ou par téléphone. Les entretiens peuvent se tenir à Ramatuelle, à Courbevoie ou en visioconférence.',
		topics: TOPICS,
		success_message:
			'Votre demande de rendez-vous a bien été enregistrée. Nous vous confirmons le créneau rapidement.'
	},
	seo: {
		site_name: 'Patrimoine & Sérénité',
		title_template: '%s - Patrimoine & Sérénité',
		default_title: 'Patrimoine & Sérénité - Conseil en gestion de patrimoine indépendant',
		description:
			'Patrimoine & Sérénité accompagne les entreprises, les dirigeants et les personnes privées dans leurs choix patrimoniaux : expertise, transparence et confidentialité à Ramatuelle et Courbevoie.',
		keywords:
			'gestion de patrimoine, conseil en gestion de patrimoine, patrimoine, sérénité, expertise, transparence, confidentialité, entreprises, dirigeants, personnes privées, investissement, immobilier, assurance, transmission, Ramatuelle, Courbevoie',
		canonical_base: 'https://patrimoineserenite.ynicos.com',
		og_image: '/images/hero-accueil.jpg',
		twitter_handle: '',
		robots_index: true,
		google_verification: '',
		bing_verification: '',
		gtm_id: '',
		theme_color: 'palette:primary',
		business_type: 'ProfessionalService',
		price_range: 'Sur devis',
		street_address: 'Château de Pampelonne - Route des Plages',
		postal_code: '83350',
		city: 'Ramatuelle',
		region: 'Var',
		country: 'FR',
		opening_hours: 'Mo-Fr 09:00-18:00',
		same_as: '',
		locale: 'fr_FR',
		author: 'Georges Demarti'
	}
};

const HOME_HISTORY = {
	heading: 'Notre histoire',
	show_separators: true,
	align: 'center',
	parts: [
		{
			type: 'p',
			text:
				"Au cours de notre expérience, nous avons acquis une solide expertise juridique et financière dans les domaines de la Gestion d'Actif, Family-Office et de la Banque Privée. Nous travaillons avec des Avocats, Notaires, Expert-Comptables et Commissaires aux Comptes."
		},
		{
			type: 'p',
			text: 'En créant Patrimoine & Sérénité, nous vous accompagnons au quotidien pour :'
		},
		{
			type: 'list',
			items: [
				'Vous guider dans vos choix stratégiques juridiques et financiers',
				'Construire, consolider et transmettre votre patrimoine dans les meilleures conditions',
				'Aider à vous prémunir contre les différents risques et aléas de la vie'
			]
		},
		{
			type: 'p',
			text:
				"Notre parcours professionnel et notre diplôme d'expertise-comptable / commissariat aux comptes nous ont permis d'obtenir les agréments professionnels suivants :"
		},
		{
			type: 'list',
			items: [
				'Conseiller en investissements financiers (CIF)',
				'Intermédiaire en opérations de banque (IOBSP)',
				'Courtier en assurances',
				"Carte d'agent immobilier (Carte T, délivrée par la Chambre de commerce du Var)"
			]
		}
	]
};

const HOME_APPROACH = {
	heading: 'Notre approche',
	show_separators: true,
	align: 'center',
	parts: [
		{
			type: 'p',
			text:
				'Notre objectif est de vous accompagner tout au long de votre vie professionnelle et personnelle, pour vous aider à gérer de manière optimale et en toute sérénité vos intérêts financiers et juridiques. Pour cela, nous vous proposons ensemble :'
		},
		{ type: 'p', text: 'De réaliser un bilan patrimonial :' },
		{
			type: 'list',
			items: ["Recenser et analyser l'ensemble des biens d'une personne ou d'une institution"]
		},
		{ type: 'p', text: 'De déterminer vos objectifs patrimoniaux tels que :' },
		{
			type: 'list',
			items: [
				'Percevoir des revenus complémentaires',
				'Préparer votre retraite',
				'Maîtriser votre fiscalité',
				'Anticiper la transmission de votre patrimoine',
				'Assurer la protection de vos biens et de vos proches'
			]
		},
		{
			type: 'p',
			text:
				"À l'issue de cette étape préparatoire, nous vous proposerons différentes solutions permettant de réaliser votre projet. Pour chaque stratégie retenue, nous vous recommanderons une sélection d'offres de nos partenaires."
		}
	]
};

const BON_A_SAVOIR_PARTS = [
	{
		type: 'p',
		text:
			"Notre rémunération se compose d'honoraires ou/et de commissions de distribution perçues par nos partenaires selon nos accords commerciaux. Conformément à la directive européenne « MIF2 », en cas de perception de commission de distribution sur en-cours lié à un produit spécifique, nous ne facturerons pas d'honoraires relatifs à la sélection de ce dernier."
	},
	{
		type: 'p',
		text:
			'Vos bilans patrimoniaux sont réalisés sur le logiciel e-dixit, Éditions Francis Lefebvre (référence en termes de publications destinées aux professionnels du droit et du chiffre).'
	}
];

const AGREMENTS_ITEMS = [
	"RCP n°114240090 souscrite auprès de Covéa Risks conformément à l'article L530-2 du Code des Assurances",
	"N° d'immatriculation ORIAS en tant que CIF, Courtier en IOBSP et COA sans maniement de fonds : 14005584",
	"Membre N°E003962 de l'ANACOFI (CIF, COURTAGE et IMMO), association agréée par l'AMF",
	"Détentrice de la carte professionnelle N° CPI 8304 2017 000 019 055 auprès de la CCI du Var pour les transactions sur immeubles et fonds de commerce sans maniement de fonds",
	'Déclaration simplifiée CNIL n° 1799880',
	'TVA intracommunautaire : FR96 803 897 131'
];

const HERO_SLOGAN = 'Expertise, Transparence\net Confidentialité';

export const PAGES = [
	{
		slug: 'accueil',
		label: 'Accueil',
		title: 'Accueil',
		doc: {
			title: 'Accueil',
			seo: { title: '', description: '', og_image: '', robots: 'index' },
			blocks: [
				{
					id: 'hero-accueil',
					type: 'hero',
					title: HERO_SLOGAN,
					subtitle: '',
					image: { src: '/images/hero-accueil.jpg', alt: 'Patrimoine & Sérénité' }
				},
				{
					id: 'bandeau-accueil',
					type: 'gallery',
					heading: '',
					full_width: true,
					images: [
						{
							src: '/images/acceuil-large.jpg',
							alt: 'Conseil en gestion de patrimoine en réunion'
						}
					]
				},
				{
					id: 'histoire-approche',
					type: 'columns',
					tone: 'white',
					left: HOME_HISTORY,
					right: HOME_APPROACH
				},
				{
					id: 'bon-a-savoir',
					type: 'section',
					heading: 'Bon à savoir',
					show_heading: true,
					show_separators: false,
					tone: 'cream',
					align: 'center',
					media_side: 'right',
					image: { src: '/images/bank.jpg', alt: 'Enseigne de banque' },
					parts: BON_A_SAVOIR_PARTS,
					cta: null
				}
			]
		}
	},
	{
		slug: 'notre-societe',
		label: 'Notre société',
		title: 'Notre société',
		doc: {
			title: 'Notre société',
			seo: { title: '', description: '', og_image: '', robots: 'index' },
			blocks: [
				{
					id: 'hero-societe',
					type: 'hero',
					title:
						'Notre compétence, notre expérience et notre indépendance au service de votre patrimoine.',
					subtitle: '',
					image: { src: '/images/hero-societe.jpg', alt: 'Équipe Patrimoine & Sérénité' }
				},
				{
					id: 'presentation-societe',
					type: 'section',
					heading: 'Notre société',
					show_heading: true,
					show_separators: true,
					tone: 'white',
					align: 'center',
					media_side: 'left',
					image: { src: '/images/photo_offre.jpg', alt: 'Signature de documents patrimoniaux' },
					cta: { label: 'Contact', href: '/contact' },
					parts: [
						{
							type: 'p',
							text:
								"Patrimoine & Sérénité est une société de conseil en gestion de patrimoine indépendant. Nous accompagnons les entreprises, les dirigeants et les personnes privées dans leurs choix stratégiques juridiques, fiscaux et financiers."
						},
						{
							type: 'p',
							text:
								"Notre indépendance est un gage pour nos clients de leur offrir un conseil personnalisé et une solution pertinente pour chaque situation patrimoniale."
						}
					]
				},
				{
					id: 'histoire-societe',
					type: 'columns',
					tone: 'white',
					left: HOME_HISTORY,
					right: HOME_APPROACH
				},
				{
					id: 'equipe',
					type: 'profile',
					heading: 'Georges Demarti',
					role: 'Président',
					paragraphs: [
						"Président de Patrimoine & Sérénité, Georges Demarti conseille les entreprises, les dirigeants et les personnes privées dans la gestion et la transmission de leur patrimoine. Il intervient à Ramatuelle et accompagne ses clients partout en France.",
						"Expert-comptable et commissaire aux comptes de formation, il a acquis une solide expérience en gestion d'actifs, family-office et banque privée."
					],
					image: { src: '/images/photo_contact.jpg', alt: 'Georges Demarti' },
					subsections: [
						{
							heading: 'Coordonnées',
							paragraphs: [
								"Château de Pampelonne - Route des Plages, 83350 Ramatuelle",
								'Mobile : +33 6 66 83 86 01 — georges.demarti@patrimoine-serenite.com'
							]
						}
					]
				},
				{
					id: 'equipe-chauvin',
					type: 'profile',
					heading: 'Pascal Chauvin',
					role: 'Directeur Général',
					paragraphs: [
						"Directeur Général de Patrimoine & Sérénité, Pascal Chauvin accompagne les dirigeants et les entreprises dans la structuration, la protection et la transmission de leur patrimoine professionnel et personnel.",
						"Basé à Courbevoie, il intervient auprès des dirigeants et des personnes privées en région parisienne."
					],
					image: null,
					subsections: [
						{
							heading: 'Coordonnées',
							paragraphs: [
								'47 avenue Puvis de Chavannes, 92400 Courbevoie',
								'Mobile : +33 6 95 00 62 72 — pascal.chauvin@patrimoine-serenite.com'
							]
						}
					]
				},
				{
					id: 'bon-a-savoir-societe',
					type: 'section',
					heading: 'Bon à savoir',
					show_heading: true,
					show_separators: false,
					tone: 'cream',
					align: 'center',
					media_side: 'right',
					image: { src: '/images/bank.jpg', alt: 'Enseigne de banque' },
					parts: BON_A_SAVOIR_PARTS,
					cta: null
				}
			]
		}
	},
	{
		slug: 'notre-offre',
		label: 'Notre offre',
		title: 'Notre offre',
		doc: {
			title: 'Notre offre',
			seo: { title: '', description: '', og_image: '', robots: 'index' },
			blocks: [
				{
					id: 'hero-offre',
					type: 'hero',
					title:
						'Notre indépendance est un gage pour nos clients de leur offrir un conseil personnalisé et une solution pertinente pour chaque situation patrimoniale.',
					subtitle: '',
					image: { src: '/images/hero-offre.jpg', alt: 'Conseil en gestion de patrimoine' }
				},
				{
					id: 'offre-intro',
					type: 'section',
					heading: 'Notre offre',
					show_heading: true,
					show_separators: true,
					tone: 'white',
					align: 'center',
					media_side: 'right',
					image: { src: '/images/photo_offre.jpg', alt: 'Conseiller patrimonial au travail' },
					cta: { label: 'Contact', href: '/contact' },
					parts: [
						{
							type: 'p',
							text:
								'Nous vous accompagnons notamment dans les domaines des entreprises, dirigeants et personnes privées.'
						}
					]
				},
				{
					id: 'offre-entreprises',
					type: 'list',
					heading: 'Pour les entreprises',
					tone: 'cream',
					show_separators: false,
					items: [
						'accompagnement stratégique dans vos choix financiers et juridiques',
						'aide à la levée de fonds',
						'fusion, rachat, transmission de société',
						'assurance homme-clé'
					],
					files: [],
					note: ''
				},
				{
					id: 'offre-dirigeants',
					type: 'list',
					heading: 'Pour les dirigeants',
					tone: 'blue',
					show_separators: false,
					items: [
						'forme de société',
						'rémunération du dirigeant',
						'retraite et protection sociale du dirigeant (et du conjoint)',
						"transmission d'entreprise",
						"protection de votre entourage et de votre réussite contre les aléas de la vie"
					],
					files: [],
					note: ''
				},
				{
					id: 'offre-privees',
					type: 'list',
					heading: 'Pour les personnes privées',
					tone: 'grey',
					show_separators: false,
					items: [
						'couple et famille (régime matrimonial, transmission, succession...)',
						'retraite',
						'opération immobilière (LMNP, SCPI, démembrement...)',
						'crédit immobilier ou lombard',
						'assurances vie, prévoyance',
						'protection du conjoint survivant et des descendants',
						'placements financiers'
					],
					files: [],
					note: ''
				}
			]
		}
	},
	{
		slug: 'nos-agrements-et-diplomes',
		label: 'Nos agréments et diplômes',
		title: 'Nos agréments et diplômes',
		doc: {
			title: 'Nos agréments et diplômes',
			seo: { title: '', description: '', og_image: '', robots: 'index' },
			blocks: [
				{
					id: 'hero-agrements',
					type: 'hero',
					title: HERO_SLOGAN,
					subtitle: '',
					image: { src: '/images/hero-agrements.jpg', alt: 'Documents et agréments' }
				},
				{
					id: 'agrements-intro',
					type: 'section',
					heading: 'Nos agréments et diplômes',
					show_heading: true,
					show_separators: true,
					tone: 'white',
					align: 'center',
					media_side: 'left',
					image: { src: '/images/photo_agrements.jpg', alt: 'Livres anciens' },
					cta: null,
					parts: [
						{
							type: 'p',
							text:
								'Vous pouvez télécharger nos agréments et diplômes en cliquant sur les boutons ci-dessous :'
						}
					]
				},
				{
					id: 'agrements-liste',
					type: 'list',
					heading: 'Agréments',
					tone: 'blue',
					show_separators: false,
					items: AGREMENTS_ITEMS,
					files: [],
					note: ''
				},
				{
					id: 'diplomes-liste',
					type: 'list',
					heading: 'Diplômes',
					tone: 'cream',
					show_separators: false,
					items: [],
					files: [{ label: 'DEC Georges Demarti', href: '/docs/dec_georges_demarti.pdf' }],
					note: ''
				},
				{
					id: 'der-liste',
					type: 'list',
					heading: "Document d'entrée en relation",
					tone: 'grey',
					show_separators: false,
					items: [],
					files: [{ label: 'DER Georges Demarti', href: '/docs/DER_GD.pdf' }],
					note: ''
				}
			]
		}
	},
	{
		slug: 'contact',
		label: 'Contact',
		title: 'Contact',
		doc: {
			title: 'Contact',
			seo: { title: '', description: '', og_image: '', robots: 'index' },
			blocks: [
				{
					id: 'hero-contact',
					type: 'hero',
					title: HERO_SLOGAN,
					subtitle: '',
					image: { src: '/images/hero-contact.jpg', alt: 'Patrimoine & Sérénité' }
				},
				{
					id: 'contact-intro',
					type: 'section',
					heading: '',
					show_heading: false,
					show_separators: false,
					tone: 'cream',
					align: 'center',
					media_side: 'left',
					image: { src: '/images/photo_contact.jpg', alt: 'Georges Demarti' },
					cta: null,
					parts: [
						{
							type: 'p',
							text:
								'Pour toute information supplémentaire, veuillez nous contacter en remplissant le formulaire ci-dessous :'
						}
					]
				},
				{
					id: 'contact-coordonnees',
					type: 'section',
					heading: 'Georges Demarti',
					show_heading: true,
					show_separators: false,
					tone: 'white',
					align: 'left',
					media_side: 'right',
					image: { src: '/images/carte.jpg', alt: 'Plan d’accès à Ramatuelle' },
					cta: null,
					parts: [
						{ type: 'p', text: "Château de Pampelonne - Route des Plages\n83350 Ramatuelle" },
						{ type: 'p', text: 'Mobile : +33 6 66 83 86 01' },
						{ type: 'p', text: 'georges.demarti@patrimoine-serenite.com' }
					]
				},
				{
					id: 'contact-form',
					type: 'contact',
					heading: '',
					text: '',
					show_booking: true
				}
			]
		}
	},
	{
		slug: 'mentions-legales',
		label: 'Mentions légales',
		title: 'Mentions légales',
		doc: {
			title: 'Mentions légales',
			seo: { title: '', description: '', og_image: '', robots: 'noindex' },
			blocks: [
				{
					id: 'hero-mentions',
					type: 'hero',
					title: 'Mentions légales',
					subtitle: '',
					image: { src: '/images/hero-contact.jpg', alt: 'Patrimoine & Sérénité' }
				},
				{
					id: 'mentions-editeur',
					type: 'section',
					heading: 'Éditeur du site',
					show_heading: true,
					show_separators: true,
					tone: 'white',
					align: 'left',
					media_side: 'none',
					image: null,
					cta: null,
					parts: [
						{
							type: 'p',
							text:
								'Patrimoine & Sérénité — société de conseil en gestion de patrimoine indépendant.'
						},
						{
							type: 'p',
							text: 'Château de Pampelonne - Route des Plages, 83350 Ramatuelle'
						},
						{ type: 'p', text: 'Téléphone : +33 6 66 83 86 01' },
						{ type: 'p', text: 'E-mail : georges.demarti@patrimoine-serenite.com' },
						{ type: 'p', text: 'Directeur de la publication : Georges Demarti' }
					]
				},
				{
					id: 'mentions-legales-infos',
					type: 'section',
					heading: 'Informations légales',
					show_heading: true,
					show_separators: true,
					tone: 'white',
					align: 'left',
					media_side: 'none',
					image: null,
					cta: null,
					parts: [
						{
							type: 'p',
							text:
								"Patrimoine & Sérénité — immatriculée 1605554 à l'ORIAS en tant que CIF, IOBSP et COA sans maniement de fonds. Mandataire d'assurance. Détentrice de la carte professionnelle 600 pour les transactions sur immeubles et fonds de commerce sans maniement de fonds. Membre N°E003962 de l'ANACOFI (CIF, IOBSP et IMMO), association agréée par l'AMF."
						},
						{
							type: 'p',
							text:
								'Ce site est hébergé par OVH SAS, 2 rue Kellermann - 59100 Roubaix - France.'
						}
					]
				},
				{
					id: 'mentions-donnees',
					type: 'section',
					heading: 'Données personnelles',
					show_heading: true,
					show_separators: true,
					tone: 'white',
					align: 'left',
					media_side: 'none',
					image: null,
					cta: null,
					parts: [
						{
							type: 'p',
							text:
								"Les informations transmises via les formulaires de contact et de prise de rendez-vous sont utilisées uniquement pour répondre à votre demande. Conformément à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification et de suppression de vos données en écrivant à georges.demarti@patrimoine-serenite.com."
						}
					]
				}
			]
		}
	}
];

export const MEDIA_FILES = [
	{ file: 'hero-accueil.jpg', folder: 'hero', alt: 'Patrimoine & Sérénité - accueil' },
	{ file: 'hero-societe.jpg', folder: 'hero', alt: 'Patrimoine & Sérénité - notre société' },
	{ file: 'hero-offre.jpg', folder: 'hero', alt: 'Patrimoine & Sérénité - notre offre' },
	{ file: 'hero-agrements.jpg', folder: 'hero', alt: 'Patrimoine & Sérénité - agréments' },
	{ file: 'hero-contact.jpg', folder: 'hero', alt: 'Patrimoine & Sérénité - contact' },
	{ file: 'acceuil-large.jpg', folder: 'site', alt: 'Conseil en gestion de patrimoine en réunion' },
	{ file: 'bank.jpg', folder: 'site', alt: 'Enseigne de banque' },
	{ file: 'photo_offre.jpg', folder: 'site', alt: 'Conseiller patrimonial au travail' },
	{ file: 'photo_agrements.jpg', folder: 'site', alt: 'Livres anciens' },
	{ file: 'photo_contact.jpg', folder: 'site', alt: 'Georges Demarti' },
	{ file: 'carte.jpg', folder: 'site', alt: 'Plan d’accès à Ramatuelle' },
	{ file: 'logo_1.png', folder: 'logos', alt: 'Logo Patrimoine & Sérénité' },
	{ file: 'logo_2.png', folder: 'logos', alt: 'Logo Patrimoine & Sérénité' },
	{ file: 'logo_footer.png', folder: 'logos', alt: 'Logo Patrimoine & Sérénité' }
];
