import { defaultLocale, type Locale } from "@/i18n/config";

export type NavigationLink = { name: string; href: string; note?: string; indent?: boolean };

export type NavigationGroup = {
	label: string;
	title: string;
	href: string;
	items: NavigationLink[];
	footerItems?: NavigationLink[];
};

export type NavigationSection = {
	key: string;
	label: string;
	title: string;
	fullTitle?: string;
	href: string;
	items?: NavigationLink[];
	groups?: NavigationGroup[];
};

export type MapMarket = {
	iso: string;
	name: string;
	highlightIso?: string;
	modalTitle: string;
	modalDescription: string;
	address: string;
	region: string;
	email?: string;
};

export type SiteContent = {
	languageSwitcher: {
		label: string;
		options: Array<{ locale: Locale; label: string }>;
	};
	nav: {
		brand: string;
		menuLabel: string;
		closeLabel: string;
		intro: string;
		description: string;
		contactLabel: string;
		exploreLabel: string;
		sections: NavigationSection[];
	};
	footer: {
		copyright: string;
		navigationLabel: string;
		contact: string;
		findLocalExpert: string;
		privacyPolicy: string;
		legalNotice: string;
		cookieSettings: string;
		cookieSettingsDescription: string;
		closeCookieSettings: string;
		privacy: string;
		terms: string;
		transparency: string;
		supplierCodeEn: string;
		supplierCodeEs: string;
		linkedin: string;
	};
	contact: {
		title: string;
		description: string;
		headquartersLabel: string;
		directions: string;
		form: {
			firstName: string;
			lastName: string;
			email: string;
			subject: string;
			message: string;
			consent: string;
			submit: string;
		};
	};
	home: {
		slogan: {
			swapOld: string;
			swapNew: string;
			afterSwap: string;
			line2: string;
		};
		hero: {
			kicker: string;
			titleLines: string[];
			mission: string;
			description: string;
			explore: string;
			contact: string;
			backdropAlt: string;
			brandAlt: string;
		};
		whatWeDo: {
			kicker: string;
			title: string;
			description: string;
			cta: string;
			imageAlt: string;
			imageCaption: string;
			imageNote: string;
			tabbed: {
				tabs: Array<{
					id: string;
					label: string;
					body: string;
					image: string;
					imageAlt: string;
				}>;
			};
			signals: Array<{
				title: string;
				body: string;
				details: string;
			}>;
		};
		news: {
			title: string;
			viewAll: string;
			readStory: string;
			readArticle: string;
			featured: {
				category: string;
				title: string;
				description: string;
			};
			items: Array<{
				category: string;
				title: string;
				description: string;
			}>;
		};
		productSection: {
			kicker: string;
			title: string;
			subtitle: string;
			description: string;
			enterChapter: string;
		};
		map: {
			sectionTitle: string;
			coverageLabel: string;
			operatingMarketsLabel: string;
			companySummary: string;
			parentSummary: string;
			marketsSuffix: string;
			dragHint: string;
			resetSelection: string;
			fallbackImageAlt: string;
			errors: {
				unsupportedBrowser: string;
				dataUnavailable: string;
				startupFailed: string;
				loadFailed: string;
			};
			markets: MapMarket[];
		};
	};
	productsUi: {
		introLabel: string;
		editorialOverview: string;
		continueChapter: string;
		fieldStoryLabel: string;
		whyItMatters: string;
		careLabel: string;
		backToHome: string;
		downloadLibraryLabel: string;
		downloadLibraryTitle: string;
		openResource: string;
		downloadAsset: string;
		viewAsset: string;
		continueSystem: string;
		relatedPaths: string;
	};
};

const sharedNavigation = {
	en: [
		{
			key: "about",
			label: "1.",
			title: "About Us",
			href: "/about",
			items: [
				{ name: "Who We Are", href: "/about#who-we-are" },
				{ name: "Our Mission", href: "/about#our-mission" },
				{ name: "Global Presence", href: "/about#global-presence" },
				{ name: "Team", href: "/about#team" },
				{ name: "Events & News", href: "/about#events-news" },
			],
		},
		{
			key: "aquaculture",
			label: "2.",
			title: "Aquaculture Health Concepts",
			href: "/concepts",
			groups: [
				{
					label: "2.A",
					title: "FISH\nParasite Control",
					href: "/concepts/fish",
					items: [
						{
							name: "Bath Treatments: Tarpaulin & Wellboat",
							href: "/concepts/fish#bath-treatments",
						},
						{
							name: "Species & Applications",
							href: "/concepts/fish#species-applications",
						},
						{
							name: "Dosing Systems",
							href: "/concepts/fish#dosing-systems",
						},
					],
					footerItems: [
						{
							name: "Field Support",
							href: "/concepts/fish#field-support",
						},
						{
							name: "HSE & SDS Docs",
							href: "/concepts/fish#hse-sds-docs",
						},
					],
				},
				{
					label: "2.B",
					title: "SHRIMP\nPond Health",
					href: "/concepts/shrimp",
					items: [
						{
							name: "Pond Oxygenation",
							href: "/concepts/shrimp#pond-oxygenation",
						},
						{
							name: "Outbreak Control",
							href: "/concepts/shrimp#outbreak-control",
						},
					],
					footerItems: [
						{
							name: "Field Support",
							href: "/concepts/shrimp#field-support",
						},
						{
							name: "HSE & SDS Docs",
							href: "/concepts/shrimp#hse-sds-docs",
						},
					],
				},
			],
		},
		{
			key: "systems",
			label: "3.",
			title: "Systems and Services",
			href: "/systems-services",
			items: [
				{ name: "Dosing Systems", href: "/systems-services#dosing-systems" },
				{ name: "Protocols", href: "/systems-services#protocols" },
				{ name: "On-Site Support", href: "/systems-services#on-site-support" },
				{ name: "HSE & Product Stewardship", href: "/systems-services#hse-product-stewardship" },
				{ name: "Safety guides", href: "/systems-services#safety-guides", indent: true },
			],
		},
		{
			key: "rd",
			label: "4.",
			title: "R&D",
			fullTitle: "Research and Development",
			href: "/rd",
			items: [
				{
					name: "SEATRU Research Facilities",
					href: "/rd#seatru-research-facilities",
				},
				{
					name: "Applications – Trial Research Pictures",
					href: "/rd#trial-research-pictures",
				},
			],
		},
	],
	es: [
		{
			key: "about",
			label: "1.",
			title: "Nosotros",
			href: "/about",
			items: [
				{ name: "Quiénes somos", href: "/about#who-we-are" },
				{ name: "Nuestra misión", href: "/about#our-mission" },
				{ name: "Presencia global", href: "/about#global-presence" },
				{ name: "Equipo", href: "/about#team" },
				{ name: "Eventos y noticias", href: "/about#events-news" },
			],
		},
		{
			key: "aquaculture",
			label: "2.",
			title: "Conceptos de salud acuícola",
			href: "/concepts",
			groups: [
				{
					label: "2.A",
					title: "PECES\nTratamientos antiparasitarios",
					href: "/concepts/fish",
					items: [
						{
							name: "Tratamientos de baño",
							href: "/concepts/fish#bath-treatments",
						},
						{
							name: "Aplicaciones",
							href: "/concepts/fish#species-applications",
						},
						{
							name: "Sistemas de dosificación",
							href: "/concepts/fish#dosing-systems",
						},
					],
					footerItems: [
						{
							name: "Soporte en campo",
							href: "/concepts/fish#field-support",
						},
						{
							name: "Documentos HSE y SDS",
							href: "/concepts/fish#hse-sds-docs",
						},
					],
				},
				{
					label: "2.B",
					title: "CAMARÓN\nSalud del estanque",
					href: "/concepts/shrimp",
					items: [
						{
							name: "Oxigenación de estanques",
							href: "/concepts/shrimp#pond-oxygenation",
						},
						{
							name: "Control de brotes",
							href: "/concepts/shrimp#outbreak-control",
						},
					],
					footerItems: [
						{
							name: "Soporte en campo",
							href: "/concepts/shrimp#field-support",
						},
						{
							name: "Documentos HSE y SDS",
							href: "/concepts/shrimp#hse-sds-docs",
						},
					],
				},
			],
		},
		{
			key: "systems",
			label: "3.",
			title: "Sistemas y servicios",
			href: "/systems-services",
			items: [
				{ name: "Sistemas de dosificación", href: "/systems-services#dosing-systems" },
				{ name: "Protocolos", href: "/systems-services#protocols" },
				{ name: "Soporte en sitio", href: "/systems-services#on-site-support" },
				{ name: "HSE y gestión responsable del producto", href: "/systems-services#hse-product-stewardship" },
				{ name: "Guías de seguridad", href: "/systems-services#safety-guides", indent: true },
			],
		},
		{
			key: "rd",
			label: "4.",
			title: "I+D",
			fullTitle: "Investigación y Desarrollo",
			href: "/rd",
			items: [
				{
					name: "Instalaciones de investigación SEATRU",
					href: "/rd#seatru-research-facilities",
				},
				{
					name: "Imágenes de ensayos de aplicación",
					href: "/rd#trial-research-pictures",
				},
			],
		},
	],
	no: [
		{
			key: "about",
			label: "1.",
			title: "Om oss",
			href: "/about",
			items: [
				{ name: "Hvem vi er", href: "/about#who-we-are" },
				{ name: "Vår misjon", href: "/about#our-mission" },
				{ name: "Global tilstedeværelse", href: "/about#global-presence" },
				{ name: "Team", href: "/about#team" },
				{ name: "Arrangementer og nyheter", href: "/about#events-news" },
			],
		},
		{
			key: "aquaculture",
			label: "2.",
			title: "Helsekonsepter for akvakultur",
			href: "/concepts",
			groups: [
				{
					label: "2.A",
					title: "FISK\nParasittbehandlinger",
					href: "/concepts/fish",
					items: [
						{
							name: "Badbehandlinger",
							href: "/concepts/fish#bath-treatments",
						},
						{
							name: "Bruksområder",
							href: "/concepts/fish#species-applications",
						},
						{
							name: "Doseringssystemer",
							href: "/concepts/fish#dosing-systems",
						},
					],
					footerItems: [
						{
							name: "Feltstøtte",
							href: "/concepts/fish#field-support",
						},
						{
							name: "HSE- og SDS-dokumenter",
							href: "/concepts/fish#hse-sds-docs",
						},
					],
				},
				{
					label: "2.B",
					title: "REKER\nDammehelse",
					href: "/concepts/shrimp",
					items: [
						{
							name: "Damoksygenering",
							href: "/concepts/shrimp#pond-oxygenation",
						},
						{
							name: "Utbruddskontroll",
							href: "/concepts/shrimp#outbreak-control",
						},
					],
					footerItems: [
						{
							name: "Feltstøtte",
							href: "/concepts/shrimp#field-support",
						},
						{
							name: "HSE- og SDS-dokumenter",
							href: "/concepts/shrimp#hse-sds-docs",
						},
					],
				},
			],
		},
		{
			key: "systems",
			label: "3.",
			title: "Systemer og tjenester",
			href: "/systems-services",
			items: [
				{ name: "Doseringssystemer", href: "/systems-services#dosing-systems" },
				{ name: "Protokoller", href: "/systems-services#protocols" },
				{ name: "Støtte på stedet", href: "/systems-services#on-site-support" },
				{ name: "HSE og produktansvar", href: "/systems-services#hse-product-stewardship" },
				{ name: "Sikkerhetsveiledninger", href: "/systems-services#safety-guides", indent: true },
			],
		},
		{
			key: "rd",
			label: "4.",
			title: "FoU",
			fullTitle: "Forskning og utvikling",
			href: "/rd",
			items: [
				{
					name: "SEATRU forskningsfasiliteter",
					href: "/rd#seatru-research-facilities",
				},
				{ name: "Bilder fra applikasjonsforsøk", href: "/rd#trial-research-pictures" },
			],
		},
	],
} satisfies Record<Locale, NavigationSection[]>;

const marketData: Record<Locale, MapMarket[]> = {
	en: [
		{
			iso: "AUS",
			name: "Australia",
			highlightIso: "AUS",
			modalTitle: "Australia Market",
			modalDescription:
				"Commercial distribution coverage across Australia for Aqua Pharma treatment systems and support.",
			address: "Sydney, Australia",
			region: "Oceania",
			email: "australia@aquapharma.example",
		},
		{
			iso: "BEL",
			name: "Belgium",
			highlightIso: "BEL",
			modalTitle: "Belgium Market",
			modalDescription:
				"Benelux access point for formulation partnerships, supply coordination, and field support.",
			address: "Brussels, Belgium",
			region: "Europe",
			email: "belgium@aquapharma.example",
		},
		{
			iso: "CAN",
			name: "Canada",
			highlightIso: "CAN",
			modalTitle: "Canada Market",
			modalDescription:
				"North American delivery coverage for water chemistry systems, dosing workflows, and customer onboarding.",
			address: "Toronto, Canada",
			region: "North America",
			email: "canada@aquapharma.example",
		},
		{
			iso: "CHL",
			name: "Chile",
			highlightIso: "CHL",
			modalTitle: "Chile Market",
			modalDescription:
				"Regional support for Latin American aquaculture operations, conditioning systems, and treatment rollout.",
			address: "Santiago, Chile",
			region: "South America",
			email: "chile@aquapharma.example",
		},
		{
			iso: "ECU",
			name: "Ecuador",
			highlightIso: "ECU",
			modalTitle: "Ecuador Market",
			modalDescription:
				"Shrimp and aquaculture market support for formulation deployment, performance checks, and local coordination.",
			address: "Quito, Ecuador",
			region: "South America",
			email: "ecuador@aquapharma.example",
		},
		{
			iso: "IDN",
			name: "Indonesia",
			highlightIso: "IDN",
			modalTitle: "Indonesia Market",
			modalDescription:
				"Operational coverage for Southeast Asia with support around oxygenation, treatment quality, and local delivery.",
			address: "Jakarta, Indonesia",
			region: "Asia",
			email: "indonesia@aquapharma.example",
		},
		{
			iso: "NOR",
			name: "Norway",
			highlightIso: "NOR",
			modalTitle: "Norway Market",
			modalDescription:
				"Coverage for cold-water fish farming operations, treatment integration, and partner support in the Nordics.",
			address: "Oslo, Norway",
			region: "Europe",
			email: "norway@aquapharma.example",
		},
		{
			iso: "SCT",
			name: "Scotland",
			highlightIso: "GBR",
			modalTitle: "Scotland Market",
			modalDescription:
				"Scottish market coverage for salmon farming and partner operations, represented as a focused market point.",
			address: "Edinburgh, Scotland",
			region: "Europe",
			email: "scotland@aquapharma.example",
		},
		{
			iso: "GRC",
			name: "Greece",
			highlightIso: "GRC",
			modalTitle: "Greece Market",
			modalDescription: "Fish-health trials and application development in Greek waters.",
			address: "Greece",
			region: "Europe",
		},
	],
	es: [
		{
			iso: "AUS",
			name: "Australia",
			highlightIso: "AUS",
			modalTitle: "Mercado de Australia",
			modalDescription:
				"Cobertura comercial en Australia para los sistemas de tratamiento y soporte de Aqua Pharma.",
			address: "Sídney, Australia",
			region: "Oceanía",
			email: "australia@aquapharma.example",
		},
		{
			iso: "BEL",
			name: "Bélgica",
			highlightIso: "BEL",
			modalTitle: "Mercado de Bélgica",
			modalDescription:
				"Punto de acceso Benelux para alianzas de formulación, coordinación de suministro y soporte en campo.",
			address: "Bruselas, Bélgica",
			region: "Europa",
			email: "belgium@aquapharma.example",
		},
		{
			iso: "CAN",
			name: "Canadá",
			highlightIso: "CAN",
			modalTitle: "Mercado de Canadá",
			modalDescription:
				"Cobertura en Norteamérica para sistemas de química del agua, dosificación y acompañamiento al cliente.",
			address: "Toronto, Canadá",
			region: "Norteamérica",
			email: "canada@aquapharma.example",
		},
		{
			iso: "CHL",
			name: "Chile",
			highlightIso: "CHL",
			modalTitle: "Mercado de Chile",
			modalDescription:
				"Soporte regional para operaciones acuícolas en Latinoamérica, sistemas de acondicionamiento y despliegue de tratamientos.",
			address: "Santiago, Chile",
			region: "Sudamérica",
			email: "chile@aquapharma.example",
		},
		{
			iso: "ECU",
			name: "Ecuador",
			highlightIso: "ECU",
			modalTitle: "Mercado de Ecuador",
			modalDescription:
				"Soporte para el mercado camaronero y acuícola con despliegue de formulaciones, verificación de desempeño y coordinación local.",
			address: "Quito, Ecuador",
			region: "Sudamérica",
			email: "ecuador@aquapharma.example",
		},
		{
			iso: "IDN",
			name: "Indonesia",
			highlightIso: "IDN",
			modalTitle: "Mercado de Indonesia",
			modalDescription:
				"Cobertura operativa para el Sudeste Asiático con apoyo en oxigenación, calidad del tratamiento y entrega local.",
			address: "Yakarta, Indonesia",
			region: "Asia",
			email: "indonesia@aquapharma.example",
		},
		{
			iso: "NOR",
			name: "Noruega",
			highlightIso: "NOR",
			modalTitle: "Mercado de Noruega",
			modalDescription:
				"Cobertura para la salmonicultura en aguas frías, integración de tratamientos y soporte a socios nórdicos.",
			address: "Oslo, Noruega",
			region: "Europa",
			email: "norway@aquapharma.example",
		},
		{
			iso: "SCT",
			name: "Escocia",
			highlightIso: "GBR",
			modalTitle: "Mercado de Escocia",
			modalDescription:
				"Cobertura del mercado escocés para salmonicultura y operaciones asociadas, representada como un punto de enfoque.",
			address: "Edimburgo, Escocia",
			region: "Europa",
			email: "scotland@aquapharma.example",
		},
		{
			iso: "GRC",
			name: "Grecia",
			highlightIso: "GRC",
			modalTitle: "Mercado de Grecia",
			modalDescription: "Ensayos y desarrollo de aplicaciones para la salud de peces en aguas griegas.",
			address: "Grecia",
			region: "Europa",
		},
	],
	no: [
		{
			iso: "AUS",
			name: "Australia",
			highlightIso: "AUS",
			modalTitle: "Australia-markedet",
			modalDescription:
				"Kommersiell dekning i Australia for Aqua Pharma sine behandlingssystemer og støtte.",
			address: "Sydney, Australia",
			region: "Oseania",
			email: "australia@aquapharma.example",
		},
		{
			iso: "BEL",
			name: "Belgia",
			highlightIso: "BEL",
			modalTitle: "Belgia-markedet",
			modalDescription:
				"Benelux-knutepunkt for formuleringssamarbeid, forsyningskoordinering og feltstøtte.",
			address: "Brussel, Belgia",
			region: "Europa",
			email: "belgium@aquapharma.example",
		},
		{
			iso: "CAN",
			name: "Canada",
			highlightIso: "CAN",
			modalTitle: "Canada-markedet",
			modalDescription:
				"Nordamerikansk dekning for vannkjemisystemer, doseringsarbeidsflyt og kundeoppfølging.",
			address: "Toronto, Canada",
			region: "Nord-Amerika",
			email: "canada@aquapharma.example",
		},
		{
			iso: "CHL",
			name: "Chile",
			highlightIso: "CHL",
			modalTitle: "Chile-markedet",
			modalDescription:
				"Regional støtte for latinamerikanske akvakulturoperasjoner, kondisjoneringssystemer og behandlingsutrulling.",
			address: "Santiago, Chile",
			region: "Sør-Amerika",
			email: "chile@aquapharma.example",
		},
		{
			iso: "ECU",
			name: "Ecuador",
			highlightIso: "ECU",
			modalTitle: "Ecuador-markedet",
			modalDescription:
				"Støtte til reke- og akvakulturmarkedet med formulering, ytelseskontroll og lokal koordinering.",
			address: "Quito, Ecuador",
			region: "Sør-Amerika",
			email: "ecuador@aquapharma.example",
		},
		{
			iso: "IDN",
			name: "Indonesia",
			highlightIso: "IDN",
			modalTitle: "Indonesia-markedet",
			modalDescription:
				"Operativ dekning for Sørøst-Asia med støtte rundt oksygenering, behandlingskvalitet og lokal levering.",
			address: "Jakarta, Indonesia",
			region: "Asia",
			email: "indonesia@aquapharma.example",
		},
		{
			iso: "NOR",
			name: "Norge",
			highlightIso: "NOR",
			modalTitle: "Norge-markedet",
			modalDescription:
				"Dekning for kaldtvannsoppdrett, behandlingsintegrasjon og partnerstøtte i Norden.",
			address: "Oslo, Norge",
			region: "Europa",
			email: "norway@aquapharma.example",
		},
		{
			iso: "SCT",
			name: "Skottland",
			highlightIso: "GBR",
			modalTitle: "Skottland-markedet",
			modalDescription:
				"Skotsk markedstilstedeværelse for lakseoppdrett og partneroperasjoner, representert som et fokuspunkt.",
			address: "Edinburgh, Skottland",
			region: "Europa",
			email: "scotland@aquapharma.example",
		},
		{
			iso: "GRC",
			name: "Hellas",
			highlightIso: "GRC",
			modalTitle: "Hellas-markedet",
			modalDescription: "Forsøk og utvikling av fiskehelseapplikasjoner i greske farvann.",
			address: "Hellas",
			region: "Europa",
		},
	],
};

const siteContentByLocale: Record<Locale, SiteContent> = {
	en: {
		languageSwitcher: {
			label: "Language",
			options: [
				{ locale: "en", label: "EN" },
				{ locale: "es", label: "ES" },
				{ locale: "no", label: "NO" },
			],
		},
		nav: {
			brand: "Aqua Pharma",
			menuLabel: "Menu",
			closeLabel: "Close navigation",
			intro: "Aqua Pharma",
			description: "Prevention and control of disease in aquaculture.",
			contactLabel: "Contact Us",
			exploreLabel: "Explore",
			sections: sharedNavigation.en,
		},
		footer: {
			copyright: "Copyright © {year} Aqua Pharma",
			navigationLabel: "Footer Navigation",
			contact: "Contact us",
			findLocalExpert: "Find a local expert",
			privacyPolicy: "Privacy Policy",
			legalNotice: "Legal Notice",
			cookieSettings: "Cookie Settings",
			cookieSettingsDescription: "This site uses necessary cookies for your selected language and core functionality. Optional cookie categories will appear here when they are enabled.",
			closeCookieSettings: "Close cookie settings",
			privacy: "Privacy Notice and Cookie Policy",
			terms: "Terms and Conditions",
			transparency: "Transparency Act",
			supplierCodeEn: "APG Supplier Code of Conduct (EN)",
			supplierCodeEs: "APG Supplier Code of Conduct (ES)",
			linkedin: "LinkedIn",
		},
		contact: {
			title: "Contact Us",
			description:
				"We’re happy to answer any questions and get you introduced to Aqua Pharma. Send us an e-mail, call one of our regional managers or fill out the form.",
			headquartersLabel: "Headquarters",
			directions: "Directions at Google Maps",
			form: {
				firstName: "First name",
				lastName: "Last name",
				email: "Email address",
				subject: "Subject",
				message: "Message",
				consent:
					"Yes, I accept that my information is stored and processed.",
				submit: "Send Message",
			},
		},
		home: {
			slogan: {
				swapOld: "Treating",
				swapNew: "Protecting",
				afterSwap: "fish.",
				line2: "We only dose what's needed.",
			},
			hero: {
				kicker: "Chapter 01 / Welfare systems at sea",
				titleLines: ["WELFARE BELOW WATER"],
				mission: "We provide Concepts and Products for Disease Prevention and Control in Fish and Shrimp Farming",
				description:
					"Aqua Pharma is an aquaculture health company focused on disease prevention and control in fish and shrimp farming. Founded in Norway in 2009, we bring high-quality, evidence-based health concepts to salmon and shrimp farmers worldwide.",
				explore: "Explore Solutions",
				contact: "Contact Us",
				backdropAlt:
					"Aerial view of aquaculture treatment operations at dusk",
				brandAlt: "Aqua Pharma",
			},
			whatWeDo: {
				kicker: "Chapter 02 / What We Do",
				title: "What We Do",
				description:
					"Aqua Pharma combines planning, calibrated dosing, and on-site support for aquaculture teams who need accurate treatment execution with less stress on fish and operators.",
				cta: "View treatment chapters",
				imageAlt:
					"A service vessel alongside a circular salmon pen in calm blue water",
				imageCaption: "Aquaculture treatment operations",
				imageNote:
					"Precision, planning, and field support in one live operating frame",
				tabbed: {
					tabs: [
						{
							id: "challenge",
							label: "Why It Matters",
							body: "As aquaculture scales to feed a growing world, disease pressure — sea lice, parasites, and shifting water conditions — threatens both fish welfare and farm productivity. Conventional responses too often stress the animals, the operators, and the surrounding environment, leaving farms exposed when treatment timing matters most.",
							image: "/images/wp/sustainability/environment.jpg",
							imageAlt:
								"Open coastal aquaculture environment under shifting weather",
						},
						{
							id: "solution",
							label: "How We Help",
							body: "Aqua Pharma answers with calibrated bath treatments, purpose-built dosing systems, and field support that put welfare first. Every dose is planned for the exact conditions on site, delivered with precision, and backed by a team that stays close to the treatment moment — protecting fish, operators, and yield together.",
							image: "/images/wp/pioneering/well-boats.jpg",
							imageAlt:
								"Aqua Pharma well-boat treatment operation alongside a salmon pen",
						},
					],
				},
				signals: [
					{
						title: "Prevention first",
						body: "Protocols and readiness before treatment pressure rises.",
						details:
							"Establish treatment readiness protocols that maintain fish welfare while preparing for any scenario.",
					},
					{
						title: "Precise execution",
						body: "Calibrated delivery built for live farm conditions.",
						details:
							"Every dose is calibrated for the exact conditions at your site—no guesswork, just precision.",
					},
					{
						title: "Support on site",
						body: "Operational help close to the treatment moment.",
						details:
							"Our team stays close to your operations, ready to provide real-time guidance when needed.",
					},
				],
			},
			news: {
				title: "Events & News",
				viewAll: "View All News",
				readStory: "Read Full Story",
				readArticle: "Read Article",
				featured: {
					category: "Partnership & Innovation",
					title: "Monagold Farm — Advancing Aquaculture Technology",
					description:
						"The Monagold farm in Australia is pioneering next-generation aquaculture practices by trialing new feeding and water monitoring technology from AQ1, and collaborating with BioMar on an ongoing feed trial during the current cultivation. This partnership represents our commitment to sustainable, data-driven farming practices.",
				},
				items: [
					{
						category: "Best Practices",
						title: "Chile Releases Best Practices Manual for Paramove®",
						description:
							"Aqua Pharma Chile has released a comprehensive Best Practices Manual for using Paramove® in immersion treatments to control Caligus rogercresseyi in salmon farming.",
					},
					{
						category: "Research & Development",
						title: "First Cultivation Successfully Concluded",
						description:
							"On January 31st, 2024, our research facility achieved its first successful harvest, reaching our target DOC 90 with survival rates exceeding 80% in some ponds.",
					},
					{
						category: "Safety & Operations",
						title: "Emergency Simulation Exercise Completed",
						description:
							"The Aqua Pharma Chile team successfully conducted a comprehensive emergency simulation on November 14, 2025, testing coordination with emergency responders and local authorities.",
					},
				],
			},
			productSection: {
				kicker: "Chapter 03 / Treatment chapters",
				title: "Three treatment chapters",
				subtitle: "One welfare operating model.",
				description:
					"Each chapter is shaped around a different operational reality: low-impact therapeutics, water conditioning, and engineered dosing support designed for calmer execution in the field.",
				enterChapter: "Enter chapter",
			},
			map: {
				sectionTitle: "We operate around the world",
				coverageLabel: "Market coverage",
				operatingMarketsLabel: "Operating markets",
				companySummary:
					"Aqua Pharma operates in 9 countries (Australia, Belgium, Canada, Chile, Ecuador, Greece, Indonesia, Norway and Scotland), with 40 employees worldwide.",
				parentSummary:
					"Aqua Pharma Group is structurally backed by two innovative parent companies, Solvay (a global leader in sustainable materials and solutions) and Aquatiq (a Norwegian reference in Food Safety).",
				marketsSuffix: "markets",
				dragHint: "Drag to explore · Hover or click a market",
				resetSelection: "Reset selection",
				fallbackImageAlt: "Aqua Pharma world presence",
				errors: {
					unsupportedBrowser:
						"Interactive map unavailable in this browser. Enable hardware acceleration or try Safari or Chrome.",
					dataUnavailable:
						"Interactive map data could not be loaded.",
					startupFailed:
						"Interactive map failed to start in this browser.",
					loadFailed: "Interactive map failed to load.",
				},
				markets: marketData.en,
			},
		},
		productsUi: {
			introLabel: "01 / Context",
			editorialOverview: "Editorial Overview",
			continueChapter: "Continue the chapter",
			fieldStoryLabel: "02 / Field Story",
			whyItMatters: "Why it matters",
			careLabel: "03 / Care",
			backToHome: "Back to home",
			downloadLibraryLabel: "Download Library",
			downloadLibraryTitle: "Product collateral from the original site.",
			openResource: "Open resource",
			downloadAsset: "Download asset",
			viewAsset: "View asset",
			continueSystem: "Continue through the system",
			relatedPaths: "Related product paths.",
		},
	},
	es: {
		languageSwitcher: {
			label: "Idioma",
			options: [
				{ locale: "en", label: "EN" },
				{ locale: "es", label: "ES" },
				{ locale: "no", label: "NO" },
			],
		},
		nav: {
			brand: "Aqua Pharma",
			menuLabel: "Menú",
			closeLabel: "Cerrar navegación",
			intro: "Aqua Pharma",
			description: "Prevención y control de enfermedades en acuicultura.",
			contactLabel: "Contáctanos",
			exploreLabel: "Explorar",
			sections: sharedNavigation.es,
		},
		footer: {
			copyright: "Copyright © {year} Aqua Pharma",
			navigationLabel: "Navegación de pie de página",
			contact: "Contáctanos",
			findLocalExpert: "Encuentra un experto local",
			privacyPolicy: "Política de privacidad",
			legalNotice: "Aviso legal",
			cookieSettings: "Configuración de cookies",
			cookieSettingsDescription: "Este sitio utiliza cookies necesarias para el idioma seleccionado y las funciones básicas. Las categorías opcionales aparecerán aquí cuando estén habilitadas.",
			closeCookieSettings: "Cerrar configuración de cookies",
			privacy: "Aviso de privacidad y política de cookies",
			terms: "Términos y condiciones",
			transparency: "Ley de transparencia",
			supplierCodeEn: "Código de conducta APG para proveedores (EN)",
			supplierCodeEs: "Código de conducta APG para proveedores (ES)",
			linkedin: "LinkedIn",
		},
		contact: {
			title: "Contáctanos",
			description:
				"Con gusto responderemos tus preguntas y te conectaremos con Aqua Pharma. Envíanos un correo, llama a uno de nuestros responsables regionales o completa el formulario.",
			headquartersLabel: "Oficina central",
			directions: "Cómo llegar en Google Maps",
			form: {
				firstName: "Nombre",
				lastName: "Apellido",
				email: "Correo electrónico",
				subject: "Asunto",
				message: "Mensaje",
				consent:
					"Sí, acepto que mi información sea almacenada y procesada.",
				submit: "Enviar mensaje",
			},
		},
		home: {
			slogan: {
				swapOld: "Tratar",
				swapNew: "Proteger",
				afterSwap: "peces.",
				line2: "Solo dosificamos lo necesario.",
			},
			hero: {
				kicker: "Capítulo 01 / Sistemas de bienestar en el mar",
				titleLines: ["WELFARE BELOW WATER"],
				mission: "Ofrecemos conceptos y productos para la prevención y el control de enfermedades en la acuicultura de peces y camarones.",
				description:
					"Aqua Pharma es una empresa de salud acuícola centrada en la prevención y el control de enfermedades en la acuicultura de peces y camarones. Fundada en Noruega en 2009, aportamos conceptos de salud de alta calidad y basados en evidencia a productores de salmón y camarón de todo el mundo.",
				explore: "Explorar soluciones",
				contact: "Contáctanos",
				backdropAlt:
					"Vista aérea de operaciones de tratamiento acuícola al atardecer",
				brandAlt: "Aqua Pharma",
			},
			whatWeDo: {
				kicker: "Capítulo 02 / Lo que hacemos",
				title: "Lo que hacemos",
				description:
					"Aqua Pharma combina planificación, dosificación calibrada y apoyo en sitio para equipos acuícolas que necesitan una ejecución precisa con menos estrés para peces y operadores.",
				cta: "Ver capítulos de tratamiento",
				imageAlt:
					"Una embarcación de servicio junto a una jaula circular de salmón en aguas calmas",
				imageCaption: "Operaciones de tratamiento acuícola",
				imageNote:
					"Precisión, planificación y apoyo en terreno en una misma operación",
				tabbed: {
					tabs: [
						{
							id: "challenge",
							label: "Por qué importa",
							body: "A medida que la acuicultura crece para alimentar a un mundo en expansión, la presión de enfermedades —piojos de mar, parásitos y cambios en las condiciones del agua— amenaza tanto el bienestar de los peces como la productividad del cultivo. Las respuestas convencionales suelen estresar a los animales, a los operadores y al entorno, dejando expuestas a las granjas justo cuando el momento del tratamiento es decisivo.",
							image: "/images/wp/sustainability/environment.jpg",
							imageAlt:
								"Entorno acuícola costero abierto bajo clima cambiante",
						},
						{
							id: "solution",
							label: "Cómo ayudamos",
							body: "Aqua Pharma responde con tratamientos de baño calibrados, sistemas de dosificación diseñados a propósito y apoyo en terreno que priorizan el bienestar. Cada dosis se planifica para las condiciones exactas del sitio, se aplica con precisión y cuenta con un equipo que se mantiene cerca del momento del tratamiento, protegiendo a los peces, a los operadores y al rendimiento.",
							image: "/images/wp/pioneering/well-boats.jpg",
							imageAlt:
								"Operación de tratamiento con embarcación de Aqua Pharma junto a una jaula de salmón",
						},
					],
				},
				signals: [
					{
						title: "Prevención primero",
						body: "Protocolos y preparación antes de que aumente la presión de tratamiento.",
						details:
							"Establece protocolos de preparación que mantengan el bienestar de los peces mientras se anticipan distintos escenarios.",
					},
					{
						title: "Ejecución precisa",
						body: "Aplicación calibrada para condiciones reales de cultivo.",
						details:
							"Cada dosis se calibra para las condiciones exactas de tu operación; sin suposiciones, solo precisión.",
					},
					{
						title: "Apoyo en sitio",
						body: "Asistencia operativa cerca del momento del tratamiento.",
						details:
							"Nuestro equipo se mantiene cerca de la operación para entregar orientación en tiempo real cuando se necesita.",
					},
				],
			},
			news: {
				title: "Últimas noticias",
				viewAll: "Ver todas las noticias",
				readStory: "Leer historia completa",
				readArticle: "Leer artículo",
				featured: {
					category: "Alianzas e innovación",
					title: "Granja Monagold — Impulsando la tecnología acuícola",
					description:
						"La granja Monagold en Australia está impulsando prácticas acuícolas de nueva generación mediante pruebas de nuevas tecnologías de alimentación y monitoreo del agua de AQ1, además de colaborar con BioMar en un ensayo de alimento durante el cultivo actual. Esta alianza refleja nuestro compromiso con una producción sustentable y basada en datos.",
				},
				items: [
					{
						category: "Buenas prácticas",
						title: "Chile publica manual de buenas prácticas para Paramove®",
						description:
							"Aqua Pharma Chile ha publicado un manual integral de buenas prácticas para el uso de Paramove® en tratamientos por inmersión para controlar Caligus rogercresseyi en salmonicultura.",
					},
					{
						category: "Investigación y desarrollo",
						title: "Primer cultivo concluido con éxito",
						description:
							"El 31 de enero de 2024, nuestro centro de investigación logró su primera cosecha exitosa, alcanzando el objetivo DOC 90 con tasas de supervivencia superiores al 80% en algunos estanques.",
					},
					{
						category: "Seguridad y operaciones",
						title: "Simulacro de emergencia completado",
						description:
							"El equipo de Aqua Pharma Chile realizó con éxito un simulacro integral de emergencia el 14 de noviembre de 2025, poniendo a prueba la coordinación con servicios de emergencia y autoridades locales.",
					},
				],
			},
			productSection: {
				kicker: "Capítulo 03 / Capítulos de tratamiento",
				title: "Tres capítulos de tratamiento",
				subtitle: "Un solo modelo operativo de bienestar.",
				description:
					"Cada capítulo responde a una realidad operacional distinta: terapias de bajo impacto, acondicionamiento del agua y soporte de dosificación diseñado para una ejecución más serena en terreno.",
				enterChapter: "Entrar al capítulo",
			},
			map: {
				sectionTitle: "Operamos en todo el mundo",
				coverageLabel: "Cobertura de mercado",
				operatingMarketsLabel: "Mercados operativos",
				companySummary:
					"Aqua Pharma opera en 9 países (Australia, Bélgica, Canadá, Chile, Ecuador, Grecia, Indonesia, Noruega y Escocia), con 40 empleados en todo el mundo.",
				parentSummary:
					"Aqua Pharma Group cuenta con el respaldo estructural de dos empresas matrices innovadoras: Solvay (líder global en materiales y soluciones sostenibles) y Aquatiq (referente noruego en seguridad alimentaria).",
				marketsSuffix: "mercados",
				dragHint:
					"Arrastra para explorar · Pasa el cursor o haz clic en un mercado",
				resetSelection: "Restablecer selección",
				fallbackImageAlt: "Presencia global de Aqua Pharma",
				errors: {
					unsupportedBrowser:
						"El mapa interactivo no está disponible en este navegador. Activa la aceleración por hardware o prueba con Safari o Chrome.",
					dataUnavailable:
						"No se pudieron cargar los datos del mapa interactivo.",
					startupFailed:
						"El mapa interactivo no pudo iniciarse en este navegador.",
					loadFailed: "No se pudo cargar el mapa interactivo.",
				},
				markets: marketData.es,
			},
		},
		productsUi: {
			introLabel: "01 / Contexto",
			editorialOverview: "Visión editorial",
			continueChapter: "Continuar el capítulo",
			fieldStoryLabel: "02 / Historia en terreno",
			whyItMatters: "Por qué importa",
			careLabel: "03 / Cuidado",
			backToHome: "Volver al inicio",
			downloadLibraryLabel: "Biblioteca de descargas",
			downloadLibraryTitle:
				"Material del producto proveniente del sitio original.",
			openResource: "Abrir recurso",
			downloadAsset: "Descargar recurso",
			viewAsset: "Ver recurso",
			continueSystem: "Continuar en el sistema",
			relatedPaths: "Rutas de producto relacionadas.",
		},
	},
	no: {
		languageSwitcher: {
			label: "Språk",
			options: [
				{ locale: "en", label: "EN" },
				{ locale: "es", label: "ES" },
				{ locale: "no", label: "NO" },
			],
		},
		nav: {
			brand: "Aqua Pharma",
			menuLabel: "Meny",
			closeLabel: "Lukk navigasjon",
			intro: "Aqua Pharma",
			description: "Forebygging og kontroll av sykdom i akvakultur.",
			contactLabel: "Kontakt oss",
			exploreLabel: "Utforsk",
			sections: sharedNavigation.no,
		},
		footer: {
			copyright: "Copyright © {year} Aqua Pharma",
			navigationLabel: "Bunnmeny",
			contact: "Kontakt oss",
			findLocalExpert: "Finn en lokal ekspert",
			privacyPolicy: "Personvern",
			legalNotice: "Juridisk informasjon",
			cookieSettings: "Cookie-innstillinger",
			cookieSettingsDescription: "Dette nettstedet bruker nødvendige informasjonskapsler for valgt språk og grunnleggende funksjonalitet. Valgfrie kategorier vises her når de tas i bruk.",
			closeCookieSettings: "Lukk cookie-innstillinger",
			privacy: "Personvernerklæring og cookie-policy",
			terms: "Vilkår og betingelser",
			transparency: "Åpenhetsloven",
			supplierCodeEn: "APG Supplier Code of Conduct (EN)",
			supplierCodeEs: "APG Supplier Code of Conduct (ES)",
			linkedin: "LinkedIn",
		},
		contact: {
			title: "Kontakt oss",
			description:
				"Vi svarer gjerne på spørsmål og introduserer deg for Aqua Pharma. Send oss en e-post, ring en av våre regionale ledere eller fyll ut skjemaet.",
			headquartersLabel: "Hovedkontor",
			directions: "Veibeskrivelse i Google Maps",
			form: {
				firstName: "Fornavn",
				lastName: "Etternavn",
				email: "E-postadresse",
				subject: "Emne",
				message: "Melding",
				consent:
					"Ja, jeg godtar at informasjonen min lagres og behandles.",
				submit: "Send melding",
			},
		},
		home: {
			slogan: {
				swapOld: "Behandle",
				swapNew: "Beskytte",
				afterSwap: "fisk.",
				line2: "Vi doserer bare det som trengs.",
			},
			hero: {
				kicker: "Kapittel 01 / Velferdssystemer til sjøs",
				titleLines: ["WELFARE BELOW WATER"],
				mission: "Vi tilbyr konsepter og produkter for forebygging og kontroll av sykdom i oppdrett av fisk og reker.",
				description:
					"Aqua Pharma er et selskap innen akvakulturhelse med fokus på forebygging og kontroll av sykdom i oppdrett av fisk og reker. Selskapet ble grunnlagt i Norge i 2009 og leverer helsekonsepter av høy kvalitet, basert på dokumentert kunnskap, til lakse- og rekeprodusenter over hele verden.",
				explore: "Utforsk løsninger",
				contact: "Kontakt oss",
				backdropAlt: "Luftfoto av akvakulturbehandling i skumringen",
				brandAlt: "Aqua Pharma",
			},
			whatWeDo: {
				kicker: "Kapittel 02 / Hva vi gjør",
				title: "Hva vi gjør",
				description:
					"Aqua Pharma kombinerer planlegging, kalibrert dosering og støtte på stedet for akvakulturteam som trenger presis behandlingsgjennomføring med mindre stress for fisk og operatører.",
				cta: "Se behandlingskapitlene",
				imageAlt:
					"Et servicefartøy ved siden av en sirkulær laksemerd i stille blått vann",
				imageCaption: "Akvakulturbehandling i drift",
				imageNote:
					"Presisjon, planlegging og feltstøtte i én operativ ramme",
				tabbed: {
					tabs: [
						{
							id: "challenge",
							label: "Hvorfor det betyr noe",
							body: "Når akvakulturen vokser for å fø en verden i endring, truer sykdomspress – lakselus, parasitter og skiftende vannforhold – både fiskevelferd og produktivitet. Tradisjonelle løsninger stresser ofte både dyrene, operatørene og miljøet rundt, og lar anlegget stå utsatt akkurat når timing av behandlingen betyr mest.",
							image: "/images/wp/sustainability/environment.jpg",
							imageAlt:
								"Åpent kystnært akvakulturmiljø under skiftende vær",
						},
						{
							id: "solution",
							label: "Slik hjelper vi",
							body: "Aqua Pharma svarer med kalibrerte badebehandlinger, spesialbygde doseringssystemer og feltstøtte som setter velferd først. Hver dose planlegges for de eksakte forholdene på lokaliteten, leveres med presisjon og støttes av et team som holder seg tett på behandlingsøyeblikket – og beskytter fisk, operatører og avkastning samtidig.",
							image: "/images/wp/pioneering/well-boats.jpg",
							imageAlt:
								"Aqua Pharmas brønnbåtbehandling ved siden av en laksemerd",
						},
					],
				},
				signals: [
					{
						title: "Forebygging først",
						body: "Protokoller og beredskap før behandlingspresset øker.",
						details:
							"Etabler beredskapsprotokoller som ivaretar fiskevelferd samtidig som man forbereder seg på ulike scenarier.",
					},
					{
						title: "Presis gjennomføring",
						body: "Kalibrert levering tilpasset levende driftsforhold.",
						details:
							"Hver dose kalibreres for de eksakte forholdene på lokaliteten din – ingen gjetting, bare presisjon.",
					},
					{
						title: "Støtte på stedet",
						body: "Operativ hjelp tett på behandlingsøyeblikket.",
						details:
							"Teamet vårt holder seg tett på driften og kan gi veiledning i sanntid når det trengs.",
					},
				],
			},
			news: {
				title: "Siste nytt",
				viewAll: "Se alle nyheter",
				readStory: "Les hele saken",
				readArticle: "Les artikkel",
				featured: {
					category: "Partnerskap og innovasjon",
					title: "Monagold Farm — Fremmer akvakulturteknologi",
					description:
						"Monagold-gården i Australia tester neste generasjons akvakulturpraksis gjennom ny fôrings- og vannovervåkingsteknologi fra AQ1, samt et pågående fôringsforsøk med BioMar i dagens produksjon. Partnerskapet viser vårt engasjement for bærekraftig, datadrevet drift.",
				},
				items: [
					{
						category: "Beste praksis",
						title: "Chile lanserer beste-praksis-manual for Paramove®",
						description:
							"Aqua Pharma Chile har lansert en omfattende manual for bruk av Paramove® i nedsenkingsbehandlinger mot Caligus rogercresseyi i lakseoppdrett.",
					},
					{
						category: "Forskning og utvikling",
						title: "Første produksjonssyklus fullført med suksess",
						description:
							"31. januar 2024 nådde forskningsanlegget vårt sin første vellykkede høsting med DOC 90 og over 80 % overlevelse i enkelte dammer.",
					},
					{
						category: "Sikkerhet og drift",
						title: "Beredskapsøvelse fullført",
						description:
							"Aqua Pharma Chile gjennomførte 14. november 2025 en omfattende beredskapsøvelse med koordinering mot nødetater og lokale myndigheter.",
					},
				],
			},
			productSection: {
				kicker: "Kapittel 03 / Behandlingskapitler",
				title: "Tre behandlingskapitler",
				subtitle: "Én velferdsmodell i drift.",
				description:
					"Hvert kapittel er formet rundt en ulik operativ virkelighet: skånsomme behandlinger, vannkondisjonering og doseringsstøtte utviklet for roligere gjennomføring i felt.",
				enterChapter: "Gå til kapittel",
			},
			map: {
				sectionTitle: "Vi opererer over hele verden",
				coverageLabel: "Markedsdekning",
				operatingMarketsLabel: "Operative markeder",
				companySummary:
					"Aqua Pharma opererer i 9 land (Australia, Belgia, Canada, Chile, Ecuador, Hellas, Indonesia, Norge og Skottland), med 40 ansatte verden over.",
				parentSummary:
					"Aqua Pharma Group er strukturelt støttet av to innovative morselskaper, Solvay (en global leder innen bærekraftige materialer og løsninger) og Aquatiq (en norsk referanse innen mattrygghet).",
				marketsSuffix: "markeder",
				dragHint:
					"Dra for å utforske · Hold over eller klikk på et marked",
				resetSelection: "Nullstill valg",
				fallbackImageAlt: "Aqua Pharma sin globale tilstedeværelse",
				errors: {
					unsupportedBrowser:
						"Det interaktive kartet er ikke tilgjengelig i denne nettleseren. Aktiver maskinvareakselerasjon eller prøv Safari eller Chrome.",
					dataUnavailable:
						"Data for det interaktive kartet kunne ikke lastes.",
					startupFailed:
						"Det interaktive kartet kunne ikke starte i denne nettleseren.",
					loadFailed: "Det interaktive kartet kunne ikke lastes.",
				},
				markets: marketData.no,
			},
		},
		productsUi: {
			introLabel: "01 / Kontekst",
			editorialOverview: "Redaksjonell oversikt",
			continueChapter: "Fortsett kapitlet",
			fieldStoryLabel: "02 / Feltfortelling",
			whyItMatters: "Hvorfor det betyr noe",
			careLabel: "03 / Omsorg",
			backToHome: "Tilbake til forsiden",
			downloadLibraryLabel: "Nedlastingsbibliotek",
			downloadLibraryTitle:
				"Produktmateriell fra det opprinnelige nettstedet.",
			openResource: "Åpne ressurs",
			downloadAsset: "Last ned ressurs",
			viewAsset: "Vis ressurs",
			continueSystem: "Fortsett i systemet",
			relatedPaths: "Relaterte produktspor.",
		},
	},
};

export function getSiteContent(locale: Locale = defaultLocale): SiteContent {
	return siteContentByLocale[locale] ?? siteContentByLocale[defaultLocale];
}
