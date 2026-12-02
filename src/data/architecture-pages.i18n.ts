import type { ArchitecturePage } from "@/data/architecture-pages";

// Spanish and Norwegian versions of the brief copy (Website Architecture Brief, June 2026, v17).
// Translated from the English brief; needs review by a native speaker before launch.

type PageSet = { fish: ArchitecturePage; shrimp: ArchitecturePage; systems: ArchitecturePage; rd: ArchitecturePage };

export const architecturePagesEs: PageSet = {
    fish: {
        eyebrow: "Conceptos de salud acuícola / Peces",
        title: "Peces – Control de parásitos",
        intro: "Fundada en Noruega en 2009, Aqua Pharma ha extendido sus actividades en salmón a Escocia, Canadá y Chile, basadas en tratamientos antiparasitarios con H₂O₂, sistemas de dosificación y soporte en campo. Nuestro concepto para salmón ofrece un tratamiento de grado veterinario para los dos desafíos parasitarios y sanitarios más importantes de la salmonicultura —el piojo de mar y la enfermedad amebiana de las branquias (AGD)—, junto con la infraestructura de dosificación automatizada y el soporte experto para aplicarlos de forma segura y eficaz.",
        image: "/images/wp/products/bath-hero.jpg",
        imageAlt: "Tratamiento de salmón en un centro de cultivo",
        sections: [
            {
                id: "what-we-deliver",
                title: "Lo que ofrece nuestro concepto para salmón",
                points: [
                    "Tratamiento veterinario con H₂O₂ contra el piojo de mar — eficaz contra las especies Caligus y Lepeophtheirus, incluidos los huevos",
                    "Tratamiento veterinario con H₂O₂ contra la enfermedad amebiana de las branquias (AGD)",
                    "Sistemas de dosificación automatizados (gama S, N y W)",
                    "Protocolos de tratamiento (SOP), capacitación y soporte en sitio o remoto",
                ],
            },
            {
                id: "bath-treatments",
                title: "Tratamientos de baño: lona y wellboat",
                lead: "Cómo funciona — Tratamiento con lona",
                points: [
                    "Métodos a medida para un encierro suave de los peces",
                    "Colocación de las mangueras",
                    "Jaula cerrada con lona para el tratamiento",
                ],
                video: { src: "/VIDEO-2025-10-15-09-56-06.mp4", poster: "/images/wp/products/bath-detail.jpg", label: "Video del tratamiento" },
                sustainability: true,
            },
            {
                id: "dosing-schematic",
                title: "Esquema de dosificación",
                lead: "PREDOSIS / DOSIS PRINCIPAL",
                points: [
                    "Predosis: se bombea oxígeno a la jaula · Se aplica peróxido de hidrógeno · El aire comprimido mezcla el oxígeno y el peróxido · La manguera de titulación calcula las dosis principales.",
                    "Dosis principal: dosificación y tiempo de tratamiento máx. 30 minutos · Titulación · Liberación de la lona después de 30 minutos.",
                ],
            },
            {
                id: "species-applications",
                title: "Especies y aplicaciones",
                offers: [
                    {
                        title: "Piojo de mar (salmón)",
                        lead: "Eficaz contra las especies Caligus y Lepeophtheirus, incluidos los huevos — el único tratamiento contra el piojo de mar actualmente en uso con eficacia documentada sobre los huevos.",
                        fields: [
                            { label: "Caso de uso", value: "Tratamiento contra el piojo de mar en salmonicultura" },
                            { label: "Producto / base del tratamiento", value: "Medicamento veterinario a base de H₂O₂" },
                            { label: "Método de aplicación", value: "Tratamiento en jaula con lona o tratamiento en wellboat" },
                            { label: "Configuración operativa", value: "Sistema de dosificación automatizado, paquete de SOP y apoyo del equipo de tratamiento" },
                            { label: "Uso / estado", value: "Medicamento veterinario registrado, en uso en los mercados salmonicultores consolidados" },
                            { label: "Soporte de Aqua Pharma", value: "Capacitación, planificación del tratamiento, seguimiento en sitio o remoto" },
                        ],
                    },
                    {
                        title: "Enfermedad amebiana de las branquias – AGD (salmón)",
                        lead: "Concepto de tratamiento flexible con H₂O₂ para el manejo de la AGD.",
                        fields: [
                            { label: "Caso de uso", value: "Manejo de la enfermedad amebiana de las branquias (AGD) en salmonicultura" },
                            { label: "Producto / base del tratamiento", value: "Medicamento veterinario a base de H₂O₂" },
                            { label: "Método de aplicación", value: "Tratamiento en jaula con lona o tratamiento en wellboat" },
                            { label: "Configuración operativa", value: "Rango de dosis flexible, duración del tratamiento de 20–40 min, sistema de dosificación adaptado a las condiciones del centro" },
                            { label: "Uso / estado", value: "Utilizado en Escocia, Australia y, más recientemente, en Chile, Noruega y las Islas Feroe" },
                            { label: "Soporte de Aqua Pharma", value: "SOP, orientación sobre el tratamiento, capacitación y soporte remoto" },
                        ],
                    },
                    {
                        title: "Lubina y dorada (parásitos – Mediterráneo)",
                        lead: "La formalina está prohibida en la UE. Se necesitan opciones de tratamiento antiparasitario más seguras y sostenibles, con métodos de aplicación consistentes y controlados.",
                        fields: [
                            { label: "Caso de uso", value: "Tratamiento antiparasitario en el cultivo de lubina y dorada" },
                            { label: "Producto / base del tratamiento", value: "A base de H₂O₂" },
                            { label: "Método de aplicación", value: "Tratamiento controlado en sistemas de jaulas" },
                            { label: "Configuración operativa", value: "Sistemas de dosificación automatizados adaptados al tamaño de la jaula y a la configuración del centro, con SOP de seguridad, dosificación y tratamiento" },
                            { label: "Uso / estado", value: "Desarrollado como alternativa a la formalina; ensayos controlados y planificación de la transición cuando corresponda" },
                            { label: "Evidencia de ensayos (aguas griegas)", value: "Ensayos exitosos contra Sparicotyle chrysophrii — alta eficacia a baja dosis y con un tiempo de contacto corto. Próximos pasos: ensayos de confirmación y un plan de transición estructurado para sustituir la formalina." },
                        ],
                    },
                ],
                points: ["Por qué importa la automatización: ejecución más segura · tratamientos más rápidos · menores costos totales."],
            },
            {
                id: "dosing-systems",
                title: "Sistemas de dosificación",
                dosingSummary: true,
                link: { label: "Más información — Sistemas y servicios", href: "/systems-services#dosing-systems" },
            },
            {
                id: "field-support",
                title: "Soporte en campo",
                body: "Podemos proporcionar veterinarios y equipos de tratamiento capacitados; planificación del tratamiento; seguimiento en sitio o remoto",
                points: [
                    "HSE: gestión responsable del producto y capacitación en HSE",
                    "Experto en tratamientos: calibraciones, apoyo en tratamientos de baño y capacitación en campo",
                    "Técnico: mantenimiento y servicio de equipos",
                    "Logística: inspecciones de las instalaciones de almacenamiento",
                    "Veterinarios: diagnóstico de parásitos y protocolos de tratamiento",
                    "Microbiólogo: gestión microbiana y servicios de diagnóstico",
                    "Ventas técnicas: servicios de desinfección y bioseguridad",
                    "Biólogo, microbiólogo, veterinarios: ensayos de I+D",
                ],
            },
            {
                id: "hse-sds-docs",
                title: "Documentos HSE y SDS",
                body: "Hojas de datos de seguridad (SDS) por mercado",
                hse: true,
            },
            {
                id: "markets-contacts",
                title: "Mercados y contactos",
                body: "Canadá · Chile · Grecia · Noruega · Escocia.",
                link: { label: "Encuentre un experto local", href: "/contact#local-experts" },
                map: true,
            },
        ],
    },
    shrimp: {
        eyebrow: "Conceptos de salud acuícola / Camarón",
        title: "Camarón – Salud del estanque",
        intro: "Ofrecemos soluciones a base de H₂O₂ para la oxigenación preventiva de estanques y el manejo de brotes. Actualmente desarrollamos nuestros conceptos para el cultivo de camarón en Ecuador, Indonesia y Australia, en torno al concepto SEATRU™ y respaldados por nuestras propias instalaciones de I+D. El concepto incluye la oxigenación con H₂O₂ y el control de Vibrio (solo en Asia), complementados con sistemas de dosificación, experiencia en granjas, I+D y soporte técnico.",
        image: "/images/wp/products/water-chapter-seatru.jpg",
        imageAlt: "Estanques de cultivo de camarón",
        sections: [
            {
                id: "pond-oxygenation",
                title: "Oxigenación de estanques",
                lead: "SEATRU™ para la oxigenación de estanques — H₂O₂ de grado alimentario con integración de sensores de oxígeno disuelto.",
                offers: [
                    {
                        title: "SEATRU™ para la oxigenación de estanques",
                        fields: [
                            { label: "Caso de uso", value: "Aumentar los niveles de oxígeno disuelto en los estanques de camarón" },
                            { label: "Producto / base del tratamiento", value: "H₂O₂ de grado alimentario para oxigenación preventiva" },
                            { label: "Método de aplicación", value: "Dosificación controlada en el estanque durante la fase de producción correspondiente" },
                            { label: "Configuración operativa", value: "Sistema de dosificación avanzado, diseñado para funcionar con sensores de oxígeno disuelto y según las condiciones del estanque" },
                        ],
                    },
                ],
                sustainability: true,
                dosingSummary: true,
            },
            {
                id: "outbreak-control",
                title: "Control de brotes",
                offers: [
                    {
                        title: "SEATRU™ para el manejo de Vibrio (solo en Asia)",
                        fields: [
                            { label: "Caso de uso", value: "Acondicionamiento del agua del estanque" },
                            { label: "Producto / base del tratamiento", value: "Concepto de tratamiento del agua a base de PAA" },
                            { label: "Método de aplicación", value: "Dosificación controlada en estanques" },
                            { label: "Uso / estado", value: "Parte de la plataforma de camarón de Aqua Pharma" },
                            { label: "Soporte de Aqua Pharma", value: "Protocolos, capacitación, orientación sobre dosificación y seguimiento" },
                        ],
                    },
                ],
            },
            {
                id: "field-support",
                title: "Soporte en campo",
                body: "Protocolos, capacitación, orientación sobre dosificación y seguimiento en sitio para granjas camaroneras.",
                points: [
                    "HSE: gestión responsable del producto y capacitación en HSE",
                    "Experto: apoyo en granja y capacitación en campo",
                    "Técnico: mantenimiento y servicio de equipos",
                    "Logística: inspecciones de las instalaciones de almacenamiento",
                    "Veterinarios: diagnóstico de parásitos y protocolos de tratamiento",
                    "Microbiólogo: gestión microbiana y servicios de diagnóstico",
                    "Ventas técnicas: servicios de desinfección y bioseguridad",
                    "Biólogo, microbiólogo, veterinarios: ensayos de I+D",
                ],
            },
            {
                id: "hse-sds-docs",
                title: "Documentos HSE y SDS",
                body: "Hojas de datos de seguridad (SDS) por mercado",
                hse: true,
            },
            {
                id: "rd-markets-contacts",
                title: "I+D / Mercados y contactos",
                body: "Mercados: Ecuador · Indonesia · Australia.",
                gallery: [
                    { src: "/images/wp/media/seatru.jpg", alt: "Equipo de investigación SEATRU en una instalación camaronera" },
                    { src: "/images/wp/products/water-chapter-oxygenation.jpg", alt: "Ensayo de oxigenación de estanques de camarón" },
                    { src: "/images/wp/products/water-chapter-preparation.jpg", alt: "Preparación de un tratamiento en estanque" },
                ],
                link: { label: "Conozca nuestra I+D", href: "/rd" },
                map: true,
            },
        ],
    },
    systems: {
        eyebrow: "Equipos y experiencia integrados",
        title: "Sistemas y servicios",
        intro: "Ofrecemos equipos y servicios integrados que combinan tecnología avanzada con apoyo práctico — incluidos sistemas de dosificación automatizados, protocolos de tratamiento, capacitación de operadores, asistencia en la aplicación y orientación en HSE. Nuestras soluciones están diseñadas para ambos conceptos de salud y para operaciones acuícolas en jaulas marinas y en estanques.",
        image: "/images/wp/products/dosing-hero.jpg",
        imageAlt: "Equipo de dosificación automatizada de Aqua Pharma",
        sections: [],
    },
    rd: {
        eyebrow: "Investigación aplicada",
        title: "Investigación y Desarrollo",
        intro: "I+D aplicada y desarrollo de conceptos para peces y camarón. Aqua Pharma cuenta con sus propias instalaciones de I+D para ofrecer apoyo práctico que mejore el desempeño de las granjas.",
        image: "/images/wp/media/seatru.jpg",
        imageAlt: "Investigación SEATRU y desarrollo acuícola",
        sections: [
            {
                id: "rd-delivers",
                title: "Lo que ofrece nuestra I+D",
                points: [
                    "Pruebas controladas de protocolos de dosificación por patógeno",
                    "Posicionamiento de grado farmacéutico y de grado alimentario adaptado a la especie y a la vía de mercado",
                    "Desarrollo de sistemas de dispersión y dosificación automatizada",
                    "Ensayos en condiciones reales de granja; apoyo práctico para mejorar el desempeño de las granjas",
                ],
            },
            {
                id: "seatru-research-facilities",
                title: "Instalaciones de investigación SEATRU",
                points: [
                    "Indonesia: instalación de I+D a pequeña escala (concepto SEATRU™).",
                    "Australia: Monagold Farm — escalamiento, cultivo comercial y plataforma de pruebas.",
                    "Ecuador: stock y suministro local de producto, avanzando hacia el concepto SEATRU™.",
                ],
            },
            {
                id: "trial-research-pictures",
                title: "Aplicaciones – Imágenes de ensayos",
                gallery: [
                    { src: "/images/wp/media/breeze-trials.jpg", alt: "Ensayo de campo en un centro de salmón" },
                    { src: "/images/wp/products/bath-chapter-research.jpg", alt: "Investigadores durante un ensayo de tratamiento de baño" },
                    { src: "/images/wp/pioneering/titrations.jpg", alt: "Titulación durante un ensayo de tratamiento" },
                    { src: "/images/wp/pioneering/pre-dose.jpg", alt: "Etapa de predosis de un tratamiento con lona" },
                ],
                link: { label: "Ver aplicaciones en peces", href: "/concepts/fish#species-applications" },
            },
        ],
    },
};

export const architecturePagesNo: PageSet = {
    fish: {
        eyebrow: "Helsekonsepter for akvakultur / Fisk",
        title: "Fisk – Parasittkontroll",
        intro: "Aqua Pharma ble grunnlagt i Norge i 2009 og har utvidet virksomheten innen laks til Skottland, Canada og Chile, bygget rundt H₂O₂-baserte parasittbehandlinger, doseringssystemer og feltstøtte. Laksekonseptet vårt gir behandling av veterinær kvalitet mot de to største parasitt- og sykdomsutfordringene i lakseoppdrett — lakselus og amøbegjellesykdom (AGD) — sammen med den automatiserte doseringsinfrastrukturen og ekspertstøtten som trengs for å bruke dem trygt og effektivt.",
        image: "/images/wp/products/bath-hero.jpg",
        imageAlt: "Laksebehandling ved et sjøanlegg",
        sections: [
            {
                id: "what-we-deliver",
                title: "Dette leverer laksekonseptet vårt",
                points: [
                    "Veterinær H₂O₂-behandling mot lakselus — effektiv mot Caligus- og Lepeophtheirus-arter, inkludert egg",
                    "Veterinær H₂O₂-behandling mot amøbegjellesykdom (AGD)",
                    "Automatiserte doseringssystemer (S-, N- og W-serien)",
                    "Behandlingsprotokoller (SOP-er), opplæring og støtte på stedet eller på avstand",
                ],
            },
            {
                id: "bath-treatments",
                title: "Badbehandlinger: presenning og brønnbåt",
                lead: "Slik fungerer det — behandling med presenning",
                points: [
                    "Skreddersydde metoder for skånsom trenging av fisken",
                    "Utplassering av slangene",
                    "Merden lukkes med presenning for behandling",
                ],
                video: { src: "/VIDEO-2025-10-15-09-56-06.mp4", poster: "/images/wp/products/bath-detail.jpg", label: "Behandlingsvideo" },
                sustainability: true,
            },
            {
                id: "dosing-schematic",
                title: "Doseringsskjema",
                lead: "FORDOSE / HOVEDDOSE",
                points: [
                    "Fordose: Oksygen pumpes inn i merden · Hydrogenperoksid tilsettes · Trykkluft blander oksygen og peroksid · Titreringsslangen beregner hoveddosene.",
                    "Hoveddose: Dosering og behandlingstid maks. 30 minutter · Titrering · Presenningen slippes etter 30 minutter.",
                ],
            },
            {
                id: "species-applications",
                title: "Arter og bruksområder",
                offers: [
                    {
                        title: "Lakselus (laks)",
                        lead: "Effektiv mot Caligus- og Lepeophtheirus-arter, inkludert egg — den eneste lusebehandlingen i bruk i dag med dokumentert effekt på egg.",
                        fields: [
                            { label: "Bruksområde", value: "Behandling mot lakselus i lakseoppdrett" },
                            { label: "Produkt / behandlingsgrunnlag", value: "H₂O₂-basert veterinærlegemiddel" },
                            { label: "Påføringsmetode", value: "Merdbehandling under presenning eller brønnbåtbehandling" },
                            { label: "Operativt oppsett", value: "Automatisert doseringssystem, SOP-pakke og støtte fra behandlingsteam" },
                            { label: "Bruk / status", value: "Registrert veterinærlegemiddel, i bruk i etablerte laksemarkeder" },
                            { label: "Støtte fra Aqua Pharma", value: "Opplæring, behandlingsplanlegging, oppfølging på stedet eller på avstand" },
                        ],
                    },
                    {
                        title: "Amøbegjellesykdom – AGD (laks)",
                        lead: "Fleksibelt H₂O₂-behandlingskonsept for håndtering av AGD.",
                        fields: [
                            { label: "Bruksområde", value: "Håndtering av amøbegjellesykdom (AGD) i lakseoppdrett" },
                            { label: "Produkt / behandlingsgrunnlag", value: "H₂O₂-basert veterinærlegemiddel" },
                            { label: "Påføringsmetode", value: "Merdbehandling under presenning eller brønnbåtbehandling" },
                            { label: "Operativt oppsett", value: "Fleksibelt doseområde, behandlingstid 20–40 min, doseringssystem tilpasset forholdene på lokaliteten" },
                            { label: "Bruk / status", value: "Brukt i Skottland, Australia og senere også i Chile, Norge og på Færøyene" },
                            { label: "Støtte fra Aqua Pharma", value: "SOP-er, behandlingsveiledning, opplæring og fjernstøtte" },
                        ],
                    },
                    {
                        title: "Havabbor og havbrasme (parasitter – Middelhavet)",
                        lead: "Formalin er forbudt i EU. Det er behov for tryggere og mer bærekraftige parasittbehandlinger med konsistente, kontrollerte påføringsmetoder.",
                        fields: [
                            { label: "Bruksområde", value: "Parasittbehandling i oppdrett av havabbor og havbrasme" },
                            { label: "Produkt / behandlingsgrunnlag", value: "H₂O₂-basert" },
                            { label: "Påføringsmetode", value: "Kontrollert behandling i merdsystemer" },
                            { label: "Operativt oppsett", value: "Automatiserte doseringssystemer tilpasset merdstørrelse og lokalitetens oppsett, med SOP-er for sikkerhet, dosering og behandling" },
                            { label: "Bruk / status", value: "Utviklet som et alternativ til formalin; kontrollerte forsøk og planlegging av overgang der det er relevant" },
                            { label: "Forsøksresultater (greske farvann)", value: "Vellykkede forsøk mot Sparicotyle chrysophrii — høy effekt ved lav dose og kort kontakttid. Neste steg: bekreftende forsøk og en strukturert overgangsplan for å erstatte formalin." },
                        ],
                    },
                ],
                points: ["Hvorfor automatisering er viktig: Tryggere gjennomføring · Raskere behandlinger · Lavere totalkostnader."],
            },
            {
                id: "dosing-systems",
                title: "Doseringssystemer",
                dosingSummary: true,
                link: { label: "Les mer — Systemer og tjenester", href: "/systems-services#dosing-systems" },
            },
            {
                id: "field-support",
                title: "Feltstøtte",
                body: "Vi kan stille med veterinærer og opplærte behandlingsteam; behandlingsplanlegging; oppfølging på stedet eller på avstand",
                points: [
                    "HSE: produktansvar og HSE-opplæring",
                    "Behandlingsekspert: kalibreringer, støtte ved badbehandling og feltopplæring",
                    "Teknisk: vedlikehold og service av utstyr",
                    "Logistikk: inspeksjon av lagerfasiliteter",
                    "Veterinærer: parasittdiagnostikk og behandlingsprotokoller",
                    "Mikrobiolog: mikrobiell styring og diagnostiske tjenester",
                    "Teknisk salg: desinfeksjons- og biosikkerhetstjenester",
                    "Biolog, mikrobiolog, veterinærer: FoU-forsøk",
                ],
            },
            {
                id: "hse-sds-docs",
                title: "HSE- og SDS-dokumenter",
                body: "Sikkerhetsdatablad per marked",
                hse: true,
            },
            {
                id: "markets-contacts",
                title: "Markeder og kontakter",
                body: "Canada · Chile · Hellas · Norge · Skottland.",
                link: { label: "Finn en lokal ekspert", href: "/contact#local-experts" },
                map: true,
            },
        ],
    },
    shrimp: {
        eyebrow: "Helsekonsepter for akvakultur / Reker",
        title: "Reker – Dammehelse",
        intro: "Vi tilbyr H₂O₂-baserte løsninger for forebyggende oksygenering av dammer og håndtering av utbrudd. Vi utvikler nå konseptene våre for rekeoppdrett i Ecuador, Indonesia og Australia, bygget rundt SEATRU™-konseptet og støttet av egne FoU-fasiliteter. Konseptet omfatter H₂O₂-basert oksygenering og Vibrio-kontroll (kun Asia), supplert med doseringssystemer, oppdrettskompetanse, FoU og teknisk støtte.",
        image: "/images/wp/products/water-chapter-seatru.jpg",
        imageAlt: "Rekedammer",
        sections: [
            {
                id: "pond-oxygenation",
                title: "Damoksygenering",
                lead: "SEATRU™ for damoksygenering — H₂O₂ av næringsmiddelkvalitet med integrerte sensorer for oppløst oksygen.",
                offers: [
                    {
                        title: "SEATRU™ for damoksygenering",
                        fields: [
                            { label: "Bruksområde", value: "Øke nivået av oppløst oksygen i rekedammer" },
                            { label: "Produkt / behandlingsgrunnlag", value: "H₂O₂ av næringsmiddelkvalitet for forebyggende oksygenering" },
                            { label: "Påføringsmetode", value: "Kontrollert dosering i dammen i den aktuelle produksjonsfasen" },
                            { label: "Operativt oppsett", value: "Avansert doseringssystem utviklet for å fungere med sensorer for oppløst oksygen og forholdene i dammen" },
                        ],
                    },
                ],
                sustainability: true,
                dosingSummary: true,
            },
            {
                id: "outbreak-control",
                title: "Utbruddskontroll",
                offers: [
                    {
                        title: "SEATRU™ for Vibrio-håndtering (kun Asia)",
                        fields: [
                            { label: "Bruksområde", value: "Kondisjonering av vannet i dammen" },
                            { label: "Produkt / behandlingsgrunnlag", value: "PAA-basert vannbehandlingskonsept" },
                            { label: "Påføringsmetode", value: "Kontrollert dosering i dammer" },
                            { label: "Bruk / status", value: "Del av Aqua Pharmas rekeplattform" },
                            { label: "Støtte fra Aqua Pharma", value: "Protokoller, opplæring, doseringsveiledning og oppfølging" },
                        ],
                    },
                ],
            },
            {
                id: "field-support",
                title: "Feltstøtte",
                body: "Protokoller, opplæring, doseringsveiledning og oppfølging på stedet for rekeoppdrett.",
                points: [
                    "HSE: produktansvar og HSE-opplæring",
                    "Ekspert: støtte på anlegget og feltopplæring",
                    "Teknisk: vedlikehold og service av utstyr",
                    "Logistikk: inspeksjon av lagerfasiliteter",
                    "Veterinærer: parasittdiagnostikk og behandlingsprotokoller",
                    "Mikrobiolog: mikrobiell styring og diagnostiske tjenester",
                    "Teknisk salg: desinfeksjons- og biosikkerhetstjenester",
                    "Biolog, mikrobiolog, veterinærer: FoU-forsøk",
                ],
            },
            {
                id: "hse-sds-docs",
                title: "HSE- og SDS-dokumenter",
                body: "Sikkerhetsdatablad per marked",
                hse: true,
            },
            {
                id: "rd-markets-contacts",
                title: "FoU / Markeder og kontakter",
                body: "Markeder: Ecuador · Indonesia · Australia.",
                gallery: [
                    { src: "/images/wp/media/seatru.jpg", alt: "SEATRU-forskningsteam ved et rekeanlegg" },
                    { src: "/images/wp/products/water-chapter-oxygenation.jpg", alt: "Forsøk med oksygenering av rekedammer" },
                    { src: "/images/wp/products/water-chapter-preparation.jpg", alt: "Klargjøring av en dambehandling" },
                ],
                link: { label: "Se vår FoU", href: "/rd" },
                map: true,
            },
        ],
    },
    systems: {
        eyebrow: "Integrert utstyr og kompetanse",
        title: "Systemer og tjenester",
        intro: "Vi tilbyr integrert utstyr og tjenester som kombinerer avansert teknologi med praktisk støtte — inkludert automatiserte doseringssystemer, behandlingsprotokoller, operatøropplæring, bistand ved påføring og HSE-veiledning. Løsningene våre er utviklet for begge helsekonseptene, for akvakultur i sjømerder og i dammer.",
        image: "/images/wp/products/dosing-hero.jpg",
        imageAlt: "Automatisert doseringsutstyr fra Aqua Pharma",
        sections: [],
    },
    rd: {
        eyebrow: "Anvendt forskning",
        title: "Forskning og utvikling",
        intro: "Anvendt FoU og konseptutvikling for fisk og reker. Aqua Pharma har egne FoU-fasiliteter som gir praktisk støtte for å forbedre resultatene på anleggene.",
        image: "/images/wp/media/seatru.jpg",
        imageAlt: "SEATRU-forskning og akvakulturutvikling",
        sections: [
            {
                id: "rd-delivers",
                title: "Dette leverer vår FoU",
                points: [
                    "Kontrollert testing av doseringsprotokoller per patogen",
                    "Posisjonering i farmasøytisk kvalitet og næringsmiddelkvalitet, tilpasset art og markedsvei",
                    "Utvikling av spredningssystemer og automatisert dosering",
                    "Forsøk under reelle oppdrettsforhold; praktisk støtte for å forbedre resultatene på anleggene",
                ],
            },
            {
                id: "seatru-research-facilities",
                title: "SEATRU forskningsfasiliteter",
                points: [
                    "Indonesia: småskala FoU-fasilitet (SEATRU™-konseptet).",
                    "Australia: Monagold Farm — oppskalering, kommersielt oppdrett og testplattform.",
                    "Ecuador: lokalt produktlager og forsyning, på vei mot SEATRU™-konseptet.",
                ],
            },
            {
                id: "trial-research-pictures",
                title: "Bilder fra applikasjonsforsøk",
                gallery: [
                    { src: "/images/wp/media/breeze-trials.jpg", alt: "Feltforsøk ved et lakseanlegg" },
                    { src: "/images/wp/products/bath-chapter-research.jpg", alt: "Forskere under et forsøk med badbehandling" },
                    { src: "/images/wp/pioneering/titrations.jpg", alt: "Titrering under et behandlingsforsøk" },
                    { src: "/images/wp/pioneering/pre-dose.jpg", alt: "Fordosefasen i en behandling med presenning" },
                ],
                link: { label: "Se bruksområder for fisk", href: "/concepts/fish#species-applications" },
            },
        ],
    },
};
