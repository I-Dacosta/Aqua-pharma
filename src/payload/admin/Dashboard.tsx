import Link from "next/link";
import type { ServerProps } from "payload";
import { PencilLine } from "lucide-react";

// Start page shown above the default dashboard: one card per website page with
// "Edit" and "View on site", quick actions and how editing works.

type Copy = {
    greeting: string; intro: string; pagesTitle: string; edit: string; visualEdit: string; view: string;
    actionsTitle: string; newNews: string; newHse: string; media: string;
    tipsTitle: string; tips: string[];
    pages: Record<string, { title: string; hint: string }>;
};

const copy: Record<"en" | "nb", Copy> = {
    en: {
        greeting: "Welcome to the Aqua Pharma website admin",
        intro: "Pick the page you want to change. Every page has the same text in English, Spanish and Norwegian — switch language at the top of the edit screen.",
        pagesTitle: "Website pages", edit: "Edit text", visualEdit: "Edit home visually", view: "View on site",
        actionsTitle: "Quick actions", newNews: "Add event or news", newHse: "Upload HSE document", media: "Image library",
        tipsTitle: "How editing works",
        tips: [
            "Leave a field empty to keep the current text from the website. You only need to fill in what you want to change.",
            "Change language with the locale switch at the top of the edit screen. Each language is saved separately.",
            "Events, news and HSE documents are only shown on the site after you press Publish.",
        ],
        pages: {
            "homepage-copy": { title: "Home", hint: "Hero mission and intro" },
            "about-page": { title: "About Us", hint: "Who we are, mission, team" },
            "concepts-page": { title: "Aquaculture Health Concepts", hint: "Fish and Shrimp cards" },
            "fish-page": { title: "Fish – Parasite Control", hint: "Treatments, species, support" },
            "shrimp-page": { title: "Shrimp – Pond Health", hint: "Oxygenation, Vibrio, support" },
            "systems-page": { title: "Systems & Services", hint: "Dosing units, protocols, HSE" },
            "rd-page": { title: "R&D", hint: "Research facilities and trials" },
            "contact-page": { title: "Contact", hint: "Local experts and HSE contact" },
            "events-news-copy": { title: "Events & News headings", hint: "Title, intro, empty message" },
        },
    },
    nb: {
        greeting: "Velkommen til admin for Aqua Pharmas nettsted",
        intro: "Velg siden du vil endre. Hver side har samme tekst på engelsk, spansk og norsk — bytt språk øverst i redigeringsvinduet.",
        pagesTitle: "Sider på nettstedet", edit: "Rediger tekst", visualEdit: "Rediger forsiden visuelt", view: "Se på siden",
        actionsTitle: "Hurtigvalg", newNews: "Legg til arrangement eller nyhet", newHse: "Last opp HSE-dokument", media: "Bildebibliotek",
        tipsTitle: "Slik fungerer redigeringen",
        tips: [
            "La et felt stå tomt for å beholde teksten som står på nettstedet nå. Du trenger bare å fylle inn det du vil endre.",
            "Bytt språk med språkvelgeren øverst i redigeringsvinduet. Hvert språk lagres for seg.",
            "Arrangementer, nyheter og HSE-dokumenter vises først på nettstedet når du trykker Publiser.",
        ],
        pages: {
            "homepage-copy": { title: "Forside", hint: "Misjon og introduksjon i hero" },
            "about-page": { title: "Om oss", hint: "Hvem vi er, misjon, team" },
            "concepts-page": { title: "Helsekonsepter", hint: "Kortene for fisk og reker" },
            "fish-page": { title: "Fisk – Parasittkontroll", hint: "Behandlinger, arter, støtte" },
            "shrimp-page": { title: "Reker – Dammehelse", hint: "Oksygenering, Vibrio, støtte" },
            "systems-page": { title: "Systemer og tjenester", hint: "Doseringsenheter, protokoller, HSE" },
            "rd-page": { title: "FoU", hint: "Forskningsfasiliteter og forsøk" },
            "contact-page": { title: "Kontakt", hint: "Lokale eksperter og HSE-kontakt" },
            "events-news-copy": { title: "Overskrifter for nyheter", hint: "Tittel, intro, tom melding" },
        },
    },
};

const pagePaths: Record<string, string> = {
    "homepage-copy": "/", "about-page": "/about", "concepts-page": "/concepts", "fish-page": "/concepts/fish",
    "shrimp-page": "/concepts/shrimp", "systems-page": "/systems-services", "rd-page": "/rd", "contact-page": "/contact",
    "events-news-copy": "/about#events-news",
};

export function Dashboard({ i18n }: ServerProps) {
    const text = copy[i18n?.language === "nb" ? "nb" : "en"];
    return (
        <section className="ap-dashboard">
            <header className="ap-dashboard__header">
                <h1>{text.greeting}</h1>
                <p>{text.intro}</p>
                <Link className="ap-dashboard__visual-edit" href="/admin/globals/homepage-copy?visualEdit=1"><PencilLine size={16} aria-hidden="true" />{text.visualEdit}</Link>
            </header>

            <h2 className="ap-dashboard__title">{text.pagesTitle}</h2>
            <ul className="ap-dashboard__pages">
                {Object.entries(text.pages).map(([slug, page]) => (
                    <li key={slug} className="ap-card">
                        <div>
                            <p className="ap-card__title">{page.title}</p>
                            <p className="ap-card__hint">{page.hint}</p>
                        </div>
                        <div className="ap-card__actions">
                            <Link className="ap-button ap-button--primary" href={`/admin/globals/${slug}`}>{text.edit}</Link>
                            <a className="ap-button" href={pagePaths[slug]} target="_blank" rel="noopener noreferrer">{text.view} ↗</a>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="ap-dashboard__columns">
                <div>
                    <h2 className="ap-dashboard__title">{text.actionsTitle}</h2>
                    <div className="ap-dashboard__actions">
                        <Link className="ap-button ap-button--primary" href="/admin/collections/events-news/create">+ {text.newNews}</Link>
                        <Link className="ap-button ap-button--primary" href="/admin/collections/hse-documents/create">+ {text.newHse}</Link>
                        <Link className="ap-button" href="/admin/collections/media">{text.media}</Link>
                    </div>
                </div>
                <div>
                    <h2 className="ap-dashboard__title">{text.tipsTitle}</h2>
                    <ol className="ap-dashboard__tips">{text.tips.map((tip) => <li key={tip}>{tip}</li>)}</ol>
                </div>
            </div>
        </section>
    );
}
