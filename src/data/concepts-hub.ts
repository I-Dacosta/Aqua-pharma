import type { Locale } from "@/i18n/config";

// Aquaculture Health Concepts hub. English follows the June 2026 brief; ES/NO
// are translations that need native review. Editable in Payload ("concepts-page").

export type ConceptCard = { title: string; description: string; href: string; image: string; alt: string; cta: string };
export type ConceptsHubContent = { title: string; subtitle: string; cards: ConceptCard[] };

export const conceptsHub: Record<Locale, ConceptsHubContent> = {
    en: {
        title: "Aquaculture Health Concepts",
        subtitle: "Two proven platforms. One mission: healthier fish and shrimp farming.",
        cards: [
            { title: "Fish – Parasite Control", description: "H₂O₂-based veterinary treatments for sea lice and Amoebic Gill Disease (AGD), delivered with automated dosing systems and on-site expert support. In use across established salmon markets worldwide.", href: "/concepts/fish", image: "/images/wp/products/bath-hero.jpg", alt: "Salmon treatment at a sea farm", cta: "Explore fish" },
            { title: "Shrimp – Pond Health", description: "H₂O₂-based concepts for preventative pond oxygenation and outbreak management, backed by our own R&D facilities and supported by dosing systems and farm expertise.", href: "/concepts/shrimp", image: "/images/wp/products/water-chapter-seatru.jpg", alt: "Shrimp farming ponds", cta: "Explore shrimp" },
        ],
    },
    es: {
        title: "Conceptos de salud acuícola",
        subtitle: "Dos plataformas probadas. Una misión: una acuicultura de peces y camarón más saludable.",
        cards: [
            { title: "Peces – Control de parásitos", description: "Tratamientos veterinarios a base de H₂O₂ contra el piojo de mar y la enfermedad amebiana de las branquias (AGD), con sistemas de dosificación automatizados y soporte experto en sitio. En uso en los mercados salmonicultores consolidados de todo el mundo.", href: "/concepts/fish", image: "/images/wp/products/bath-hero.jpg", alt: "Tratamiento de salmón en un centro de cultivo", cta: "Explorar peces" },
            { title: "Camarón – Salud del estanque", description: "Conceptos a base de H₂O₂ para la oxigenación preventiva de estanques y el manejo de brotes, respaldados por nuestras propias instalaciones de I+D y apoyados por sistemas de dosificación y experiencia en granjas.", href: "/concepts/shrimp", image: "/images/wp/products/water-chapter-seatru.jpg", alt: "Estanques de cultivo de camarón", cta: "Explorar camarón" },
        ],
    },
    no: {
        title: "Helsekonsepter for akvakultur",
        subtitle: "To velprøvde plattformer. Ett mål: sunnere oppdrett av fisk og reker.",
        cards: [
            { title: "Fisk – Parasittkontroll", description: "H₂O₂-baserte veterinærbehandlinger mot lakselus og amøbegjellesykdom (AGD), levert med automatiserte doseringssystemer og ekspertstøtte på stedet. I bruk i etablerte laksemarkeder over hele verden.", href: "/concepts/fish", image: "/images/wp/products/bath-hero.jpg", alt: "Laksebehandling ved et sjøanlegg", cta: "Utforsk fisk" },
            { title: "Reker – Dammehelse", description: "H₂O₂-baserte konsepter for forebyggende oksygenering av dammer og håndtering av utbrudd, støttet av egne FoU-fasiliteter, doseringssystemer og oppdrettskompetanse.", href: "/concepts/shrimp", image: "/images/wp/products/water-chapter-seatru.jpg", alt: "Rekedammer", cta: "Utforsk reker" },
        ],
    },
};
