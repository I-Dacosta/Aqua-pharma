import type { Offer } from "@/components/core/ConceptBlocks";
import type { Locale } from "@/i18n/config";
import { architecturePagesEs, architecturePagesNo } from "@/data/architecture-pages.i18n";

export type ArchitectureSection = {
    id: string;
    title: string;
    lead?: string;
    body?: string;
    points?: string[];
    offers?: Offer[];
    link?: { label: string; href: string };
    image?: { src: string; alt: string };
    gallery?: { src: string; alt: string }[];
    map?: boolean;
    video?: { src: string; poster?: string; label: string };
    sustainability?: boolean;
    dosingSummary?: boolean;
    hse?: boolean;
};

export type ArchitecturePage = {
    eyebrow: string;
    title: string;
    intro: string;
    image: string;
    imageAlt: string;
    sections: ArchitectureSection[];
};

// Copy below follows the Website Architecture Brief (June 2026, v17) word for word.
// Designer notes from the brief are not rendered.
export const architecturePages = {
    fish: {
        eyebrow: "Aquaculture Health Concepts / Fish",
        title: "Fish – Parasite Control",
        intro: "Founded in Norway in 2009, Aqua Pharma has expanded its salmon activities to Scotland, Canada and Chile, built around H₂O₂-based parasite treatments, dosing systems and field support. Our salmon concept provides veterinary-grade treatment for the two most significant parasite and disease challenges in salmon farming — sea lice and Amoebic Gill Disease (AGD) — alongside the automated dosing infrastructure and expert support to apply them safely and effectively.",
        image: "/images/wp/products/bath-hero.jpg",
        imageAlt: "Salmon treatment at a sea farm",
        sections: [
            {
                id: "what-we-deliver",
                title: "What Our Salmon Concept Delivers",
                points: [
                    "Veterinary H₂O₂ treatment for sea lice — effective against Caligus and Lepeophtheirus species, including eggs",
                    "Veterinary H₂O₂ treatment for Amoebic Gill Disease (AGD)",
                    "Automated dosing systems (S, N and W range)",
                    "Treatment protocols (SOPs), training and on-site or remote support",
                ],
            },
            {
                id: "bath-treatments",
                title: "Bath Treatments: Tarpaulin & Wellboat",
                lead: "How It Works — Tarpaulin Treatment",
                points: [
                    "Bespoke methods for gentle crowding of fish",
                    "Placing the hoses",
                    "Cage enclosed by tarpaulin for treatment",
                ],
                video: { src: "/VIDEO-2025-10-15-09-56-06.mp4", poster: "/images/wp/products/bath-detail.jpg", label: "Treatment video" },
                sustainability: true,
            },
            {
                id: "dosing-schematic",
                title: "Dosing Schematic",
                lead: "PRE-DOSE / MAIN DOSE",
                points: [
                    "Pre-dose: Oxygen pumped into the cage · Hydrogen peroxide applied · Compressed air mixes oxygen and peroxide · Titration hose calculates main doses.",
                    "Main dose: Dosing and treatment time max. 30 minutes · Titration · Release tarpaulin after 30 minutes.",
                ],
            },
            {
                id: "species-applications",
                title: "Species & Applications",
                offers: [
                    {
                        title: "Sea Lice (salmon)",
                        lead: "Effective against Caligus and Lepeophtheirus species, including eggs — the only sea lice treatment currently in use with documented efficacy on eggs.",
                        fields: [
                            { label: "Use case", value: "Sea lice treatment in salmon farming" },
                            { label: "Product / treatment basis", value: "H₂O₂-based veterinary medicine" },
                            { label: "Application method", value: "Cage treatment under tarpaulin or wellboat treatment" },
                            { label: "Operational set-up", value: "Automated dosing system, SOP package and treatment team support" },
                            { label: "Where used / status", value: "Registered veterinary medicine, in use across established salmon markets" },
                            { label: "Support from Aqua Pharma", value: "Training, treatment planning, on-site or remote follow-up" },
                        ],
                    },
                    {
                        title: "Amoebic Gill Disease – AGD (salmon)",
                        lead: "Flexible H₂O₂ treatment concept for AGD management.",
                        fields: [
                            { label: "Use case", value: "Amoebic Gill Disease (AGD) management in salmon farming" },
                            { label: "Product / treatment basis", value: "H₂O₂-based veterinary medicine" },
                            { label: "Application method", value: "Cage treatment under tarpaulin or wellboat treatment" },
                            { label: "Operational set-up", value: "Flexible dose range, treatment duration 20–40 min, dosing system adapted to site conditions" },
                            { label: "Where used / status", value: "Used in Scotland, Australia, and more recently Chile, Norway and the Faroe Islands" },
                            { label: "Support from Aqua Pharma", value: "SOPs, treatment guidance, training and remote support" },
                        ],
                    },
                    {
                        title: "Seabass & Seabream (parasites – Mediterranean)",
                        lead: "Formalin is banned in the EU. Need for safer, more sustainable parasite-treatment options with consistent, controlled application methods.",
                        fields: [
                            { label: "Use case", value: "Parasite treatment in sea bass and sea bream farming" },
                            { label: "Product / treatment basis", value: "H₂O₂-based" },
                            { label: "Application method", value: "Controlled treatment in cage systems" },
                            { label: "Operational set-up", value: "Automated dosing systems adapted to cage size and site set-up, with safety, dosing and treatment SOPs" },
                            { label: "Where used / status", value: "Developed as a formalin alternative; controlled trials and transition planning where relevant" },
                            { label: "Trial evidence (Greek waters)", value: "Successful trials against Sparicotyle chrysophrii — high efficacy at low dose, short contact time. Next steps: confirming trials, structured transition plan for formalin substitution." },
                        ],
                    },
                ],
                points: ["Why automation matters: Safer execution · Faster treatments · Lower overall costs."],
            },
            {
                id: "dosing-systems",
                title: "Dosing Systems",
                dosingSummary: true,
                link: { label: "Read more — Systems & Services", href: "/systems-services#dosing-systems" },
            },
            {
                id: "field-support",
                title: "Field Support",
                body: "We can provide veterinarians and trained treatment teams; treatment planning; on-site or remote follow-up",
                points: [
                    "HSE: product stewardship and HSE training",
                    "Treatment expert: calibrations, bath treatment support & field training",
                    "Technical: equipment maintenance and service",
                    "Logistic: inspections of storage facilities",
                    "Vets: parasite diagnostics and treatment protocols",
                    "Microbiologist: microbial management and diagnostic services",
                    "Technical sales: disinfection and biosecurity services",
                    "Biologist, microbiologist, vets: R&D trials",
                ],
            },
            {
                id: "hse-sds-docs",
                title: "HSE & SDS Docs",
                body: "Safety Data Sheets by market",
                hse: true,
            },
            {
                id: "markets-contacts",
                title: "Markets & Contacts",
                body: "Canada · Chile · Greece · Norway · Scotland.",
                link: { label: "Find a local expert", href: "/contact#local-experts" },
                map: true,
            },
        ],
    },
    shrimp: {
        eyebrow: "Aquaculture Health Concepts / Shrimp",
        title: "Shrimp – Pond Health",
        intro: "We provide H₂O₂-based solutions for preventative pond oxygenation and outbreak management. We are now developing our concepts for shrimp farming in Ecuador, Indonesia, and Australia, built around the SEATRU™ concept and backed by our own R&D facilities. The concept supports H₂O₂-based oxygenation and Vibrio control (Asia only), complemented by dosing systems, farm expertise, R&D, and technical support.",
        image: "/images/wp/products/water-chapter-seatru.jpg",
        imageAlt: "Shrimp aquaculture ponds",
        sections: [
            {
                id: "pond-oxygenation",
                title: "Pond Oxygenation",
                lead: "SEATRU™ for Pond Oxygenation — food-grade H₂O₂ with dissolved-oxygen sensor integration.",
                offers: [
                    {
                        title: "SEATRU™ for pond oxygenation",
                        fields: [
                            { label: "Use case", value: "Increase dissolved oxygen levels in shrimp ponds" },
                            { label: "Product / treatment basis", value: "Food-grade H₂O₂ for preventative oxygenation" },
                            { label: "Application method", value: "Controlled pond dosing during the relevant production phase" },
                            { label: "Operational set-up", value: "Advanced dosing system designed to work with dissolved-oxygen sensors and pond conditions" },
                        ],
                    },
                ],
                sustainability: true,
                dosingSummary: true,
            },
            {
                id: "outbreak-control",
                title: "Outbreak Control",
                offers: [
                    {
                        title: "SEATRU™ for Vibrio Management (Asia only)",
                        fields: [
                            { label: "Use case", value: "Pond water conditioning" },
                            { label: "Product / treatment basis", value: "PAA-based water treatment concept" },
                            { label: "Application method", value: "Controlled dosing in ponds" },
                            { label: "Where used / status", value: "Part of Aqua Pharma's shrimp platform" },
                            { label: "Support from Aqua Pharma", value: "Protocols, training, dosing guidance and follow-up" },
                        ],
                    },
                ],
            },
            {
                id: "field-support",
                title: "Field Support",
                body: "Protocols, training, dosing guidance and on-site follow-up for shrimp farms.",
                points: [
                    "HSE: product stewardship and HSE training",
                    "Expert: farm support & field training",
                    "Technical: equipment maintenance and service",
                    "Logistic: inspections of storage facilities",
                    "Vets: parasite diagnostics and treatment protocols",
                    "Microbiologist: microbial management and diagnostic services",
                    "Technical sales: disinfection and biosecurity services",
                    "Biologist, microbiologist, vets: R&D trials",
                ],
            },
            {
                id: "hse-sds-docs",
                title: "HSE & SDS Docs",
                body: "Safety Data Sheets by market",
                hse: true,
            },
            {
                id: "rd-markets-contacts",
                title: "R&D / Markets & Contacts",
                body: "Markets: Ecuador · Indonesia · Australia.",
                gallery: [
                    { src: "/images/wp/media/seatru.jpg", alt: "SEATRU research team at a shrimp facility" },
                    { src: "/images/wp/products/water-chapter-oxygenation.jpg", alt: "Shrimp pond oxygenation trial" },
                    { src: "/images/wp/products/water-chapter-preparation.jpg", alt: "Preparing a pond treatment" },
                ],
                link: { label: "See our R&D", href: "/rd" },
                map: true,
            },
        ],
    },
    systems: {
        eyebrow: "Integrated equipment and expertise",
        title: "Systems & Services",
        intro: "We provide integrated equipment and services that combine advanced technology with practical support — including automated dosing systems, treatment protocols, operator training, application assistance, and HSE guidance. Our solutions are designed for both Health Concepts, sea cage and pond aquaculture operations.",
        image: "/images/wp/products/dosing-hero.jpg",
        imageAlt: "Aqua Pharma automated dosing equipment",
        sections: [
            { id: "dosing-systems", title: "Dosing Systems" },
            { id: "protocols", title: "Protocols", body: "We provide treatment SOPs (standard operating procedures) for each use case — sea lice, AGD, seabass and seabream, pond oxygenation and Vibrio management — so that every treatment is applied consistently, safely and to a documented standard." },
            { id: "on-site-support", title: "On-Site Support", body: "Experts on site or remote; treatment planning and follow-up.", link: { label: "Fish", href: "/concepts/fish#field-support" } },
            {
                id: "hse-product-stewardship",
                title: "HSE & Product Stewardship",
                body: "Safety comes first in everything we do. Because working with H₂O₂ demands rigour, we back every treatment with clear best-practice guidance, hands-on drills and training — run together with local or specialised HSE companies — and a team committed to protecting people, fish and the environment. Through active product stewardship and Responsible Care®, we help farmers apply our concepts safely, consistently and with confidence.",
                points: ["Seatru™ 35FG (in Asia only) / 50FG / 20V", "Best Practice Manual Paramove®"],
                hse: true,
            },
        ],
    },
    rd: {
        eyebrow: "Applied research",
        title: "Research & Development",
        intro: "Applied R&D and concept development for fish and shrimp. Aqua Pharma has its own R&D facilities to deliver practical support to improve farm performance.",
        image: "/images/wp/media/seatru.jpg",
        imageAlt: "SEATRU research and aquaculture development",
        sections: [
            {
                id: "rd-delivers",
                title: "What Our R&D Delivers",
                points: [
                    "Controlled testing of dosing protocols by pathogen",
                    "Pharma-grade and food-grade positioning adapted to species and market pathway",
                    "Development of dispersal systems and automated dosing",
                    "Trials under real farm conditions; practical support to improve farm performance",
                ],
            },
            {
                id: "seatru-research-facilities",
                title: "SEATRU Research Facilities",
                points: [
                    "Indonesia: small-scale R&D facility (SEATRU™ concept).",
                    "Australia: Monagold Farm — scale-up, commercial farming and test platform.",
                    "Ecuador: local product stock & supply, building toward the SEATRU™ concept.",
                ],
            },
            {
                id: "trial-research-pictures",
                title: "Applications – Trial Research Pictures",
                gallery: [
                    { src: "/images/wp/media/breeze-trials.jpg", alt: "Field trial at a salmon farm" },
                    { src: "/images/wp/products/bath-chapter-research.jpg", alt: "Researchers during a bath treatment trial" },
                    { src: "/images/wp/pioneering/titrations.jpg", alt: "Titration during a treatment trial" },
                    { src: "/images/wp/pioneering/pre-dose.jpg", alt: "Pre-dose stage of a tarpaulin treatment" },
                ],
                link: { label: "Explore fish applications", href: "/concepts/fish#species-applications" },
            },
        ],
    },
} satisfies Record<string, ArchitecturePage>;

export function getArchitecturePages(locale: Locale) {
    if (locale === "es") return architecturePagesEs;
    if (locale === "no") return architecturePagesNo;
    return architecturePages;
}
