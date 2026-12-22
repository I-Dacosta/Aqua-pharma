import type { Field, GlobalConfig } from "payload";
import { previewURL } from "./preview-url";

// Page copy globals. Every text field is localized (EN/ES/NO). When a field is
// left empty the page falls back to the copy in the source files, so editors
// only need to fill in what they want to change. Field names are part of the
// database schema; tabs, labels and descriptions are presentation only.

type Bilingual = { en: string; nb: string };
const t = (en: string, nb: string): Bilingual => ({ en, nb });

const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user);
const access = { read: () => true, update: authenticated };
const emptyHint = t("Leave empty to keep the current website text.", "La stå tomt for å beholde teksten som står på nettstedet nå.");

const text = (name: string, label: Bilingual, description?: Bilingual): Field => ({ name, label, type: "text", localized: true, admin: { description: description ?? emptyHint } });
const area = (name: string, label: Bilingual, description?: Bilingual, rows = 3): Field => ({ name, label, type: "textarea", localized: true, admin: { description: description ?? emptyHint, rows } });
const list = (name: string, label: Bilingual, description: Bilingual): Field => ({
    name, label, type: "array", localized: true,
    labels: { singular: t("Item", "Punkt"), plural: t("Items", "Punkter") },
    admin: { description, initCollapsed: true, components: { RowLabel: "/payload/admin/SectionRowLabel#TextRowLabel" } },
    fields: [{ name: "text", label: t("Text", "Tekst"), type: "textarea", required: true, admin: { rows: 2 } }],
});
const tab = (label: Bilingual, fields: Field[], description?: Bilingual) => ({ label, description, fields });

const sectionsField: Field = {
    name: "sections",
    label: t("Page sections", "Seksjoner på siden"),
    type: "array",
    localized: true,
    labels: { singular: t("Section", "Seksjon"), plural: t("Sections", "Seksjoner") },
    admin: {
        description: t(
            "One row per section, in the order they appear on the page. Open a row to edit its text. Do not add or remove rows — new sections need a developer.",
            "Én rad per seksjon, i samme rekkefølge som på siden. Åpne en rad for å redigere teksten. Ikke legg til eller fjern rader — nye seksjoner krever en utvikler.",
        ),
        initCollapsed: true,
        components: { RowLabel: "/payload/admin/SectionRowLabel#SectionRowLabel" },
    },
    fields: [
        { name: "sectionId", label: t("Section ID", "Seksjons-ID"), type: "text", required: true, admin: { readOnly: true, description: t("Links this row to its place on the page.", "Kobler raden til riktig sted på siden.") } },
        { name: "title", label: t("Heading", "Overskrift"), type: "text" },
        { type: "row", fields: [
            { name: "lead", label: t("Lead line", "Ingress"), type: "textarea", admin: { rows: 2, width: "50%", description: t("Short highlighted line under the heading.", "Kort uthevet linje under overskriften.") } },
            { name: "body", label: t("Body text", "Brødtekst"), type: "textarea", admin: { rows: 2, width: "50%" } },
        ] },
        { name: "points", label: t("Bullet points", "Punktliste"), type: "array", labels: { singular: t("Point", "Punkt"), plural: t("Points", "Punkter") }, admin: { initCollapsed: true, components: { RowLabel: "/payload/admin/SectionRowLabel#TextRowLabel" } }, fields: [{ name: "text", label: t("Text", "Tekst"), type: "textarea", required: true, admin: { rows: 2 } }] },
        { name: "offers", label: t("Offer cards", "Tilbudskort"), type: "array", labels: { singular: t("Card", "Kort"), plural: t("Cards", "Kort") }, admin: { initCollapsed: true, description: t("The 'Our offer' cards: use case, treatment basis, application and so on.", "«Vårt tilbud»-kortene: bruksområde, behandlingsgrunnlag, påføring osv."), components: { RowLabel: "/payload/admin/SectionRowLabel#TextRowLabel" } }, fields: [
            { name: "title", label: t("Card title", "Korttittel"), type: "text", required: true },
            { name: "lead", label: t("Lead line", "Ingress"), type: "textarea", admin: { rows: 2 } },
            { name: "fields", label: t("Rows", "Rader"), type: "array", labels: { singular: t("Row", "Rad"), plural: t("Rows", "Rader") }, admin: { initCollapsed: true, components: { RowLabel: "/payload/admin/SectionRowLabel#TextRowLabel" } }, fields: [
                { type: "row", fields: [
                    { name: "label", label: t("Label", "Etikett"), type: "text", required: true, admin: { width: "35%" } },
                    { name: "value", label: t("Text", "Tekst"), type: "textarea", required: true, admin: { width: "65%", rows: 2 } },
                ] },
            ] },
        ] },
        { name: "linkLabel", label: t("Button label", "Knappetekst"), type: "text", admin: { description: t("Only used when the section has a button.", "Brukes bare når seksjonen har en knapp.") } },
    ],
};

const pagesGroup = t("Website pages", "Sider på nettstedet");
const preview = (path: string) => () => path;

const headerImages = (): Field[] => ["heroImage", "heroImage2", "heroImage3"].map((name, i) => ({
    name, type: "upload", relationTo: "media", label: `Header image ${i + 1}`,
    admin: { description: "Shared across languages. Leave empty to use the default photo for this slide." },
}));

const stepVideos = (): Field[] => ["treatmentVideo", "treatmentVideo2", "treatmentVideo3"].map((name, i) => ({
    name, type: "upload", relationTo: "videos", label: `Tarpaulin treatment: step ${i + 1}`,
    admin: { description: "Leave empty to use the original trimmed clip." },
}));

const conceptPage = (slug: string, label: Bilingual, path: string): GlobalConfig => ({
    slug,
    label,
    admin: { group: pagesGroup, preview: preview(path), livePreview: { url: previewURL(slug.replace("-page", "")), openByDefault: false }, description: t(`Page content and media for ${path}.`, `Tekst på ${path}. Bilder, lenker og oppsett styres i koden.`) },
    access,
    fields: [{ name: "visualPreviewBridge", type: "ui", admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } } }, { type: "tabs", tabs: [
        tab(t("Page header", "Toppen av siden"), [
            ...headerImages(),
            text("eyebrow", t("Small label above the title", "Liten etikett over tittelen")),
            text("title", t("Page title", "Sidetittel")),
            area("intro", t("Intro text", "Introduksjon"), undefined, 4),
        ]),
        tab(t("Sections", "Seksjoner"), [...(slug === "fish-page" ? stepVideos() : []), sectionsField]),
    ] }],
});

export const pageGlobals: GlobalConfig[] = [
    {
        slug: "about-page", label: t("About Us", "Om oss"), access,
        admin: { group: pagesGroup, preview: preview("/about"), livePreview: { url: previewURL("about"), openByDefault: false }, description: t("Text on /about.", "Tekst på /about.") },
        fields: [{ name: "visualPreviewBridge", type: "ui", admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } } }, { type: "tabs", tabs: [
            tab(t("Hero", "Toppen"), [...headerImages(), text("heroKicker", t("Small label", "Liten etikett")), text("heroTitle", t("Title", "Tittel")), area("heroDescription", t("Text", "Tekst")), { name: "whoWeAre", type: "textarea", localized: true, admin: { hidden: true } }]),
            tab(t("Mission and Values", "Misjon og verdier"), [
                area("valuesIntro", t("Intro (large text)", "Introduksjon (stor tekst)")),
                area("valuesBody", t("Commitment", "Forpliktelse")),
                area("valuesAmbition", t("Ambition", "Ambisjon")),
                area("valuesHumanRights", t("People and UN goals", "Mennesker og FNs mål")),
                text("certificationsTitle", t("Certifications heading", "Overskrift for sertifiseringer")),
                area("certificationsBody", t("Certifications text", "Tekst om sertifiseringer"), undefined, 4),
            ]),
            tab(t("Team", "Team"), [{ name: "teamImage", label: "Team image", type: "upload", relationTo: "media" }, text("teamKicker", t("Small label", "Liten etikett")), text("teamTitle", t("Heading", "Overskrift"))]),
        ] }],
    },
    {
        slug: "concepts-page", label: t("Aquaculture Health Concepts", "Helsekonsepter"), access,
        admin: { group: pagesGroup, preview: preview("/concepts"), livePreview: { url: previewURL("concepts"), openByDefault: false }, description: t("Text on /concepts: the page that leads to Fish and Shrimp.", "Tekst på /concepts: siden som leder videre til Fisk og reker.") },
        fields: [{ name: "visualPreviewBridge", type: "ui", admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } } }, { type: "tabs", tabs: [
            tab(t("Heading", "Overskrift"), [text("title", t("Title", "Tittel")), area("lead", t("Lead line", "Ingress"))]),
            tab(t("Fish card", "Fiskekort"), [{ name: "fishImage", label: "Fish image", type: "upload", relationTo: "media" }, text("fishTitle", t("Title", "Tittel")), area("fishDescription", t("Text", "Tekst")), text("fishCta", t("Button label", "Knappetekst"))]),
            tab(t("Shrimp card", "Rekekort"), [{ name: "shrimpImage", label: "Shrimp image", type: "upload", relationTo: "media" }, text("shrimpTitle", t("Title", "Tittel")), area("shrimpDescription", t("Text", "Tekst")), text("shrimpCta", t("Button label", "Knappetekst"))]),
        ] }],
    },
    conceptPage("fish-page", t("Fish – Parasite Control", "Fisk – Parasittkontroll"), "/concepts/fish"),
    conceptPage("shrimp-page", t("Shrimp – Pond Health", "Reker – Dammehelse"), "/concepts/shrimp"),
    {
        slug: "systems-page", label: t("Systems & Services", "Systemer og tjenester"), access,
        admin: { group: pagesGroup, preview: preview("/systems-services"), livePreview: { url: previewURL("systems"), openByDefault: false }, description: t("Text on /systems-services.", "Tekst på /systems-services.") },
        fields: [{ name: "visualPreviewBridge", type: "ui", admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } } }, { type: "tabs", tabs: [
            tab(t("Page header", "Toppen av siden"), [...headerImages(), text("title", t("Page title", "Sidetittel")), area("intro", t("Intro text", "Introduksjon"), undefined, 4)]),
            tab(t("Dosing systems", "Doseringssystemer"), [
                { name: "units", label: t("Dosing units", "Doseringsenheter"), type: "array", localized: true, labels: { singular: t("Unit", "Enhet"), plural: t("Units", "Enheter") },
                    admin: { initCollapsed: true, description: t("Text for the S, N and W units. The unit letter is fixed.", "Tekst for enhetene S, N og W. Bokstaven er fast."), components: { RowLabel: "/payload/admin/SectionRowLabel#TextRowLabel" } },
                    fields: [
                        { name: "unit", label: t("Unit", "Enhet"), type: "text", required: true, admin: { readOnly: true } },
                        { type: "row", fields: [
                            { name: "kind", label: t("Class", "Klasse"), type: "text", admin: { width: "50%" } },
                            { name: "capacity", label: t("Capacity", "Kapasitet"), type: "text", admin: { width: "50%" } },
                        ] },
                        { name: "notes", label: t("Notes", "Merknader"), type: "textarea", admin: { rows: 2 } },
                    ] },
                list("highlights", t("Equipment highlights", "Utstyrets fordeler"), t("Highlights below the units.", "Punktlisten under enhetene.")),
            ]),
            tab(t("Protocols & support", "Protokoller og støtte"), [area("protocolsBody", t("Protocols", "Protokoller")), area("onSiteBody", t("On-Site Support", "Støtte på stedet"))]),
            tab(t("HSE", "HSE"), [
                area("hseBody", t("HSE & Product Stewardship text", "Tekst om HSE og produktansvar"), undefined, 5),
                text("safetyGuidesIntro", t("Safety guides intro", "Intro til sikkerhetsveiledninger")),
                list("safetyGuides", t("Safety guides", "Sikkerhetsveiledninger"), t("Names of the guides. Upload the PDFs under HSE documents.", "Navn på veiledningene. Last opp PDF-ene under HSE-dokumenter.")),
                area("hseCta", t("Call to action", "Oppfordring")),
            ]),
        ] }],
    },
    conceptPage("rd-page", t("R&D", "FoU"), "/rd"),
    {
        slug: "contact-page", label: t("Contact", "Kontakt"), access,
        admin: { group: pagesGroup, preview: preview("/contact"), livePreview: { url: previewURL("contact"), openByDefault: false }, description: t("Text on /contact. E-mail addresses are managed in code.", "Tekst på /contact. E-postadresser styres i koden.") },
        fields: [{ name: "visualPreviewBridge", type: "ui", admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } } }, { type: "tabs", tabs: [
            tab(t("Heading", "Overskrift"), [text("title", t("Title", "Tittel")), area("description", t("Intro (optional)", "Introduksjon (valgfri)"), t("Shown under the title. Leave empty to show no intro.", "Vises under tittelen. La stå tomt for ingen introduksjon."))]),
            tab(t("Local experts", "Lokale eksperter"), [text("localExpertsTitle", t("Heading", "Overskrift")), area("localExpertsIntro", t("Intro", "Introduksjon"))]),
            tab(t("HSE", "HSE"), [text("hseTitle", t("Heading", "Overskrift")), text("hseCta", t("Button label", "Knappetekst"))]),
        ] }],
    },
];
