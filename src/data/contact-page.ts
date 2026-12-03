import type { Locale } from "@/i18n/config";

// Contact page copy. English follows the June 2026 brief; ES/NO need native
// review. Editable in Payload ("contact-page").
export type ContactPageCopy = { localExpertsTitle: string; localExpertsIntro: string; hseTitle: string; hseCta: string; markets: string[]; salesSubject: string };

export const contactPageCopy: Record<Locale, ContactPageCopy> = {
    en: { localExpertsTitle: "Find a local expert", localExpertsIntro: "Sales Contacts by Country", hseTitle: "HSE & Product Stewardship", hseCta: "Contact our Global HSE manager", markets: ["Australia", "Belgium", "Canada", "Chile", "Ecuador", "Greece", "Indonesia", "Norway", "Scotland"], salesSubject: "Sales enquiry" },
    es: { localExpertsTitle: "Encuentre un experto local", localExpertsIntro: "Contactos comerciales por país", hseTitle: "HSE y gestión responsable del producto", hseCta: "Contacte a nuestro gerente global de HSE", markets: ["Australia", "Bélgica", "Canadá", "Chile", "Ecuador", "Grecia", "Indonesia", "Noruega", "Escocia"], salesSubject: "Consulta comercial" },
    no: { localExpertsTitle: "Finn en lokal ekspert", localExpertsIntro: "Salgskontakter per land", hseTitle: "HSE og produktansvar", hseCta: "Kontakt vår globale HSE-leder", markets: ["Australia", "Belgia", "Canada", "Chile", "Ecuador", "Hellas", "Indonesia", "Norge", "Skottland"], salesSubject: "Salgshenvendelse" },
};
