import type { Locale } from "@/i18n/config";
import type { SelectorCopy } from "@/components/core/DosingSelector";

// Shared labels for the concept, Systems & Services and R&D pages.
// English follows the June 2026 architecture brief; ES/NO need native review.

export type ConceptUi = {
    onThisPage: string;
    sustainabilityTitle: string;
    sustainabilityBody: string;
    hseButton: string;
    dosingUnits: [string, string, string];
    dosingReadMore: string;
    hseDocuments: { title: string; language: string; types: Record<string, string>; languages: { en: string; es: string } };
};

export const conceptUi: Record<Locale, ConceptUi> = {
    en: {
        onThisPage: "On this page",
        sustainabilityTitle: "Sustainability",
        sustainabilityBody: "H₂O₂ dilutes rapidly into water and oxygen after use. CO₂-neutral products available on request.",
        hseButton: "Contact our Global HSE manager",
        dosingUnits: ["S · Medium capacity", "N · High capacity", "W · Wellboat"],
        dosingReadMore: "Read more — Systems & Services",
        hseDocuments: { title: "Downloads", language: "Document language", types: { sds: "Safety Data Sheet", "safety-guide": "Safety guide", manual: "Best practice manual" }, languages: { en: "EN", es: "ES" } },
    },
    es: {
        onThisPage: "En esta página",
        sustainabilityTitle: "Sostenibilidad",
        sustainabilityBody: "El H₂O₂ se descompone rápidamente en agua y oxígeno después de su uso. Productos con huella de CO₂ neutra disponibles a pedido.",
        hseButton: "Contacte a nuestro gerente global de HSE",
        dosingUnits: ["S · Capacidad media", "N · Alta capacidad", "W · Wellboat"],
        dosingReadMore: "Más información — Sistemas y servicios",
        hseDocuments: { title: "Descargas", language: "Idioma del documento", types: { sds: "Hoja de datos de seguridad", "safety-guide": "Guía de seguridad", manual: "Manual de buenas prácticas" }, languages: { en: "EN", es: "ES" } },
    },
    no: {
        onThisPage: "På denne siden",
        sustainabilityTitle: "Bærekraft",
        sustainabilityBody: "H₂O₂ brytes raskt ned til vann og oksygen etter bruk. CO₂-nøytrale produkter er tilgjengelige på forespørsel.",
        hseButton: "Kontakt vår globale HSE-leder",
        dosingUnits: ["S · Middels kapasitet", "N · Høy kapasitet", "W · Brønnbåt"],
        dosingReadMore: "Les mer — Systemer og tjenester",
        hseDocuments: { title: "Nedlastinger", language: "Dokumentspråk", types: { sds: "Sikkerhetsdatablad", "safety-guide": "Sikkerhetsveiledning", manual: "Beste praksis-manual" }, languages: { en: "EN", es: "ES" } },
    },
};

export type SystemsCopy = {
    sections: { dosing: string; protocols: string; onSite: string; hse: string };
    unitLabel: string;
    units: { unit: string; kind: string; capacity: string; notes: string }[];
    comparisonTitle: string;
    comparisonCaption: string;
    tableHeaders: [string, string, string, string];
    factsheet: string;
    highlightsTitle: string;
    highlights: string[];
    protocolsBody: string;
    onSiteBody: string;
    fishButton: string;
    shrimpButton: string;
    hseBody: string;
    safetyGuidesTitle: string;
    safetyGuidesIntro: string;
    safetyGuides: string[];
    hseCta: string;
    selector: SelectorCopy;
};

export const systemsCopy: Record<Locale, SystemsCopy> = {
    en: {
        sections: { dosing: "Dosing Systems", protocols: "Protocols", onSite: "On-Site Support", hse: "HSE & Product Stewardship" },
        unitLabel: "Unit",
        units: [
            { unit: "S", kind: "Medium-capacity", capacity: "2,500 Lpm", notes: "Doses pharmaceutical-grade 50% H₂O₂ and alternative medicines; can draw water samples back to the container." },
            { unit: "N", kind: "High-capacity", capacity: "6,000 Lpm", notes: "As S, plus pre-dilution to ensure operator & fish safety/welfare in high-volume dosing." },
            { unit: "W", kind: "Low-capacity (Well-boat)", capacity: "750 Lpm", notes: "Doses pharmaceutical-grade 50% H₂O₂ and alternative medicines into vessel wells." },
        ],
        comparisonTitle: "Equipment comparison",
        comparisonCaption: "Comparison of dosing units S, N and W",
        tableHeaders: ["Unit", "Class", "Capacity", "Notes"],
        factsheet: "Download equipment factsheet",
        highlightsTitle: "Equipment Highlights",
        highlights: ["Fully automated dosing", "PLC controlled & monitored", "Self-regulating dosing at up to 2,500 Lpm", "Alternative-medicine capacity", "Compatible with central dispersal systems", "Housed in an insulated ISO 10 ft shipping container", "Maximum dosing accuracy in a user-friendly package", "Capacity for remote control and data logging"],
        protocolsBody: "We provide treatment SOPs (standard operating procedures) for each use case — sea lice, AGD, seabass and seabream, pond oxygenation and Vibrio management — so that every treatment is applied consistently, safely and to a documented standard.",
        onSiteBody: "Experts on site or remote; treatment planning and follow-up.",
        fishButton: "FISH",
        shrimpButton: "SHRIMP",
        hseBody: "Safety comes first in everything we do. Because working with H₂O₂ demands rigour, we back every treatment with clear best-practice guidance, hands-on drills and training — run together with local or specialised HSE companies — and a team committed to protecting people, fish and the environment. Through active product stewardship and Responsible Care®, we help farmers apply our concepts safely, consistently and with confidence.",
        safetyGuidesTitle: "Safety guides",
        safetyGuidesIntro: "Download our latest safety guides:",
        safetyGuides: ["Seatru™ 35FG (in Asia only) / 50FG / 20V", "Best Practice Manual Paramove®"],
        hseCta: "Contact our Global HSE manager for discussions or improvements on HSE and Product Stewardship.",
        selector: { title: "Equipment selector", intro: "Answer two questions to see which dosing unit fits your operation.", siteQuestion: "Where will you dose?", sites: { cage: "Sea cage (tarpaulin)", wellboat: "Wellboat" }, flowQuestion: "Required dosing flow", flows: { standard: "Up to 2,500 Lpm", high: "High-volume dosing, up to 6,000 Lpm" }, resultLabel: "Suggested unit", confirm: "Final set-up depends on site conditions.", contact: "Contact us to confirm." },
    },
    es: {
        sections: { dosing: "Sistemas de dosificación", protocols: "Protocolos", onSite: "Soporte en sitio", hse: "HSE y gestión responsable del producto" },
        unitLabel: "Unidad",
        units: [
            { unit: "S", kind: "Capacidad media", capacity: "2.500 l/min", notes: "Dosifica H₂O₂ al 50 % de grado farmacéutico y medicamentos alternativos; puede tomar muestras de agua y llevarlas de vuelta al contenedor." },
            { unit: "N", kind: "Alta capacidad", capacity: "6.000 l/min", notes: "Igual que S, más predilución para garantizar la seguridad del operador y la seguridad/bienestar de los peces en dosificaciones de gran volumen." },
            { unit: "W", kind: "Baja capacidad (wellboat)", capacity: "750 l/min", notes: "Dosifica H₂O₂ al 50 % de grado farmacéutico y medicamentos alternativos en los pozos de la embarcación." },
        ],
        comparisonTitle: "Comparación de equipos",
        comparisonCaption: "Comparación de las unidades de dosificación S, N y W",
        tableHeaders: ["Unidad", "Clase", "Capacidad", "Notas"],
        factsheet: "Descargar ficha técnica del equipo",
        highlightsTitle: "Características del equipo",
        highlights: ["Dosificación totalmente automatizada", "Controlado y monitoreado por PLC", "Dosificación autorregulada de hasta 2.500 l/min", "Capacidad para medicamentos alternativos", "Compatible con sistemas centrales de dispersión", "Alojado en un contenedor ISO aislado de 10 pies", "Máxima precisión de dosificación en un equipo fácil de usar", "Capacidad de control remoto y registro de datos"],
        protocolsBody: "Ofrecemos SOP (procedimientos operativos estándar) de tratamiento para cada caso de uso — piojo de mar, AGD, lubina y dorada, oxigenación de estanques y manejo de Vibrio — para que cada tratamiento se aplique de forma consistente, segura y según un estándar documentado.",
        onSiteBody: "Expertos en sitio o en forma remota; planificación del tratamiento y seguimiento.",
        fishButton: "PECES",
        shrimpButton: "CAMARÓN",
        hseBody: "La seguridad es lo primero en todo lo que hacemos. Como trabajar con H₂O₂ exige rigor, respaldamos cada tratamiento con orientación clara sobre buenas prácticas, simulacros prácticos y capacitación —realizados junto con empresas de HSE locales o especializadas— y con un equipo comprometido con la protección de las personas, los peces y el medio ambiente. A través de una gestión activa del producto y de Responsible Care®, ayudamos a los productores a aplicar nuestros conceptos de forma segura, consistente y con confianza.",
        safetyGuidesTitle: "Guías de seguridad",
        safetyGuidesIntro: "Descargue nuestras guías de seguridad más recientes:",
        safetyGuides: ["Seatru™ 35FG (solo en Asia) / 50FG / 20V", "Manual de buenas prácticas Paramove®"],
        hseCta: "Contacte a nuestro gerente global de HSE para conversar o proponer mejoras en HSE y gestión responsable del producto.",
        selector: { title: "Selector de equipos", intro: "Responda dos preguntas para ver qué unidad de dosificación se adapta a su operación.", siteQuestion: "¿Dónde va a dosificar?", sites: { cage: "Jaula marina (lona)", wellboat: "Wellboat" }, flowQuestion: "Caudal de dosificación requerido", flows: { standard: "Hasta 2.500 l/min", high: "Dosificación de gran volumen, hasta 6.000 l/min" }, resultLabel: "Unidad sugerida", confirm: "La configuración final depende de las condiciones del centro.", contact: "Contáctenos para confirmarla." },
    },
    no: {
        sections: { dosing: "Doseringssystemer", protocols: "Protokoller", onSite: "Støtte på stedet", hse: "HSE og produktansvar" },
        unitLabel: "Enhet",
        units: [
            { unit: "S", kind: "Middels kapasitet", capacity: "2 500 l/min", notes: "Doserer 50 % H₂O₂ av farmasøytisk kvalitet og alternative legemidler; kan hente vannprøver tilbake til containeren." },
            { unit: "N", kind: "Høy kapasitet", capacity: "6 000 l/min", notes: "Som S, med fortynning på forhånd for å sikre operatørens sikkerhet og fiskens sikkerhet/velferd ved dosering av store volumer." },
            { unit: "W", kind: "Lav kapasitet (brønnbåt)", capacity: "750 l/min", notes: "Doserer 50 % H₂O₂ av farmasøytisk kvalitet og alternative legemidler i båtens brønner." },
        ],
        comparisonTitle: "Sammenligning av utstyr",
        comparisonCaption: "Sammenligning av doseringsenhetene S, N og W",
        tableHeaders: ["Enhet", "Klasse", "Kapasitet", "Merknader"],
        factsheet: "Last ned produktark for utstyret",
        highlightsTitle: "Utstyrets fordeler",
        highlights: ["Helautomatisk dosering", "PLS-styrt og overvåket", "Selvregulerende dosering på opptil 2 500 l/min", "Kapasitet for alternative legemidler", "Kompatibel med sentrale spredningssystemer", "Plassert i en isolert ISO 10 fots container", "Maksimal doseringsnøyaktighet i en brukervennlig pakke", "Kapasitet for fjernstyring og datalogging"],
        protocolsBody: "Vi leverer behandlings-SOP-er (standard operasjonsprosedyrer) for hvert bruksområde — lakselus, AGD, havabbor og havbrasme, damoksygenering og Vibrio-håndtering — slik at hver behandling gjennomføres konsistent, trygt og etter en dokumentert standard.",
        onSiteBody: "Eksperter på stedet eller på avstand; behandlingsplanlegging og oppfølging.",
        fishButton: "FISK",
        shrimpButton: "REKER",
        hseBody: "Sikkerhet kommer først i alt vi gjør. Fordi arbeid med H₂O₂ krever grundighet, støtter vi hver behandling med tydelig veiledning om beste praksis, praktiske øvelser og opplæring — gjennomført sammen med lokale eller spesialiserte HSE-selskaper — og et team som er forpliktet til å beskytte mennesker, fisk og miljø. Gjennom aktivt produktansvar og Responsible Care® hjelper vi oppdrettere å bruke konseptene våre trygt, konsistent og med trygghet.",
        safetyGuidesTitle: "Sikkerhetsveiledninger",
        safetyGuidesIntro: "Last ned våre nyeste sikkerhetsveiledninger:",
        safetyGuides: ["Seatru™ 35FG (kun i Asia) / 50FG / 20V", "Beste praksis-manual Paramove®"],
        hseCta: "Kontakt vår globale HSE-leder for dialog om eller forbedringer innen HSE og produktansvar.",
        selector: { title: "Utstyrsvelger", intro: "Svar på to spørsmål for å se hvilken doseringsenhet som passer driften din.", siteQuestion: "Hvor skal du dosere?", sites: { cage: "Sjømerd (presenning)", wellboat: "Brønnbåt" }, flowQuestion: "Nødvendig doseringsmengde", flows: { standard: "Opptil 2 500 l/min", high: "Dosering av store volumer, opptil 6 000 l/min" }, resultLabel: "Foreslått enhet", confirm: "Endelig oppsett avhenger av forholdene på lokaliteten.", contact: "Kontakt oss for å bekrefte." },
    },
};
