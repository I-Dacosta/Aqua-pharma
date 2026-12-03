import type { Field, GlobalConfig } from "payload";

// Page copy globals. Every text field is localized (EN/ES/NO). When a field is
// left empty the page falls back to the copy in the source files, so editors
// only need to fill in what they want to change.

const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user);
const access = { read: () => true, update: authenticated };
const text = (name: string, label?: string): Field => ({ name, label, type: "text", localized: true });
const area = (name: string, label?: string): Field => ({ name, label, type: "textarea", localized: true });
const list = (name: string, label: string): Field => ({ name, label, type: "array", localized: true, fields: [{ name: "text", type: "textarea", required: true }] });

const sectionsField: Field = {
    name: "sections",
    type: "array",
    localized: true,
    admin: { description: "One row per section on the page. Keep the section ID as it is: it links the text to the right place on the page." },
    fields: [
        { name: "sectionId", type: "text", required: true, admin: { readOnly: true } },
        { name: "title", type: "text" },
        { name: "lead", type: "textarea" },
        { name: "body", type: "textarea" },
        { name: "points", type: "array", fields: [{ name: "text", type: "textarea", required: true }] },
        { name: "offers", label: "Offer cards", type: "array", fields: [
            { name: "title", type: "text", required: true },
            { name: "lead", type: "textarea" },
            { name: "fields", type: "array", fields: [{ name: "label", type: "text", required: true }, { name: "value", type: "textarea", required: true }] },
        ] },
        { name: "linkLabel", label: "Button label", type: "text" },
    ],
};

const conceptPage = (slug: string, label: string): GlobalConfig => ({
    slug,
    label,
    admin: { group: "Pages" },
    access,
    fields: [text("eyebrow"), text("title"), area("intro"), sectionsField],
});

export const pageGlobals: GlobalConfig[] = [
    { slug: "about-page", label: "About Us", admin: { group: "Pages" }, access, fields: [
        text("heroKicker", "Hero kicker"), text("heroTitle", "Hero title"), area("heroDescription", "Hero text"),
        area("whoWeAre", "Who We Are"),
        area("valuesIntro", "Mission and Values — intro"), area("valuesBody", "Mission and Values — commitment"), area("valuesAmbition", "Mission and Values — ambition"), area("valuesHumanRights", "Mission and Values — human rights"),
        text("certificationsTitle", "Certifications title"), area("certificationsBody", "Certifications text"),
        text("teamKicker", "Team kicker"), text("teamTitle", "Team title"),
    ] },
    { slug: "concepts-page", label: "Aquaculture Health Concepts", admin: { group: "Pages" }, access, fields: [
        text("title"), area("lead"),
        text("fishTitle", "Fish card title"), area("fishDescription", "Fish card text"), text("fishCta", "Fish card button"),
        text("shrimpTitle", "Shrimp card title"), area("shrimpDescription", "Shrimp card text"), text("shrimpCta", "Shrimp card button"),
    ] },
    conceptPage("fish-page", "Fish – Parasite Control"),
    conceptPage("shrimp-page", "Shrimp – Pond Health"),
    conceptPage("rd-page", "R&D"),
    { slug: "systems-page", label: "Systems & Services", admin: { group: "Pages" }, access, fields: [
        text("title"), area("intro"),
        { name: "units", label: "Dosing units", type: "array", localized: true, fields: [
            { name: "unit", type: "text", required: true, admin: { readOnly: true } },
            { name: "kind", label: "Class", type: "text" }, { name: "capacity", type: "text" }, { name: "notes", type: "textarea" },
        ] },
        list("highlights", "Equipment highlights"),
        area("protocolsBody", "Protocols"), area("onSiteBody", "On-Site Support"), area("hseBody", "HSE & Product Stewardship"),
        text("safetyGuidesIntro", "Safety guides intro"), list("safetyGuides", "Safety guides"), area("hseCta", "HSE call to action"),
    ] },
    { slug: "contact-page", label: "Contact", admin: { group: "Pages" }, access, fields: [
        text("title"), area("description", "Intro (optional)"),
        text("localExpertsTitle", "Find a local expert — title"), area("localExpertsIntro", "Find a local expert — intro"),
        text("hseTitle", "HSE title"), text("hseCta", "HSE button"),
    ] },
];
