import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "@payloadcms/translations/languages/en";
import sharp from "sharp";
import path from "node:path";
import { secondaryPages, bridgeField } from "./payload/site-pages";
import { actionLabels } from "./payload/action-labels";
import { pageGlobals } from "./payload/page-globals";
import { previewURL } from "./payload/preview-url";

const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user);
const t = (enText: string, nbText: string) => ({ en: enText, nb: nbText });
const publishedOnly = ({ req }: { req: { user?: unknown } }) => (req.user ? true : { _status: { equals: "published" as const } });
const visualPreviewBridge = { name: "visualPreviewBridge", type: "ui" as const, admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } } };

const groups = {
    pages: t("Website pages", "Sider på nettstedet"),
    news: t("Events & News", "Arrangementer og nyheter"),
    hse: t("HSE documents", "HSE-dokumenter"),
    library: t("Library", "Bibliotek"),
    admin: t("Admin", "Administrasjon"),
};

export default buildConfig({
    secret: process.env.PAYLOAD_SECRET || "",
    db: postgresAdapter({ push: false, pool: { connectionString: process.env.DATABASE_URL || "postgres://localhost:5432/aqua_pharma" } }),
    editor: lexicalEditor(),
    sharp,
    i18n: { supportedLanguages: { en }, fallbackLanguage: "en" },
    admin: {
        user: "users",
        importMap: { baseDir: path.resolve(process.cwd(), "src") },
        meta: { titleSuffix: " · Aqua Pharma admin", icons: [{ rel: "icon", url: "/favicon.ico" }] },
        components: {
            graphics: { Logo: "/payload/admin/Logo#Logo", Icon: "/payload/admin/Icon#Icon" },
            views: { dashboard: { Component: "/payload/admin/Dashboard#Dashboard" } },
        },
    },
    localization: {
        locales: [{ code: "en", label: "English" }, { code: "es", label: "Español" }, { code: "no", label: "Norsk" }],
        defaultLocale: "en",
        fallback: true,
    },
    collections: [
        { slug: "design-notes", admin: { group: false, useAsTitle: "target", defaultColumns: ["page", "target", "note", "status", "createdAt"] }, access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated }, fields: [
            { name: "page", type: "text", required: true, maxLength: 160 }, { name: "target", type: "text", required: true, maxLength: 200 }, { name: "locale", type: "text", required: true, maxLength: 12 }, { name: "note", type: "textarea", required: true, maxLength: 4000 }, { name: "status", type: "select", options: ["open", "resolved"], defaultValue: "open", required: true },
            { name: "anchor", type: "group", fields: [
                { name: "region", type: "text", maxLength: 200 },
                { name: "element", type: "text", maxLength: 240 },
                { name: "x", type: "number", min: 0, max: 1 },
                { name: "y", type: "number", min: 0, max: 1 },
            ] },
        ] },
        { slug: "videos", admin: { group: groups.library, useAsTitle: "filename" }, access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated }, upload: { staticDir: "media/videos", mimeTypes: ["video/mp4", "video/webm"] }, fields: [] },
        {
            slug: "events-news",
            labels: { singular: t("Event or news", "Arrangement eller nyhet"), plural: t("Events & News", "Arrangementer og nyheter") },
            admin: {
                group: groups.news,
                useAsTitle: "title",
                defaultColumns: ["title", "type", "startsAt", "_status"],
                listSearchableFields: ["title", "excerpt"],
                description: t(
                    "Shown on Home (next event and the three latest items) and on About → Events & News. Upcoming events are highlighted automatically and move to the archive when the date has passed.",
                    "Vises på forsiden (neste arrangement og de tre siste sakene) og på Om oss → Arrangementer og nyheter. Kommende arrangementer fremheves automatisk og flyttes til arkivet når datoen er passert.",
                ),
                preview: () => "/about#events-news",
                livePreview: { url: previewURL("events-news"), openByDefault: false },
            },
            defaultSort: "-startsAt",
            versions: { drafts: true },
            access: { read: publishedOnly, create: authenticated, update: authenticated, delete: authenticated },
            fields: [
                visualPreviewBridge,
                { name: "title", label: t("Title", "Tittel"), type: "text", required: true, localized: true },
                { name: "excerpt", label: t("Short text", "Kort tekst"), type: "textarea", required: true, localized: true, admin: { rows: 3, description: t("Two or three sentences shown on the card.", "To eller tre setninger som vises på kortet.") } },
                { name: "image", label: t("Image", "Bilde"), type: "upload", relationTo: "media" },
                { name: "type", label: t("Type", "Type"), type: "select", required: true, defaultValue: "event", options: [{ label: t("Event", "Arrangement"), value: "event" }, { label: t("R&D", "FoU"), value: "rd" }, { label: t("Press", "Presse"), value: "press" }], admin: { position: "sidebar" } },
                { name: "startsAt", label: t("Date", "Dato"), type: "date", required: true, admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } } },
                { name: "endsAt", label: t("End date", "Sluttdato"), type: "date", admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" }, description: t("Only for events that last several days.", "Bare for arrangementer over flere dager."), condition: (data) => data?.type === "event" } },
                { type: "collapsible", label: t("Event details", "Detaljer om arrangementet"), admin: { condition: (data) => data?.type === "event" }, fields: [
                    { name: "location", label: t("Location", "Sted"), type: "text", admin: { description: t("City and country, e.g. Trondheim, Norway.", "By og land, f.eks. Trondheim, Norge.") } },
                    { type: "row", fields: [
                        { name: "organizer", label: t("Organiser", "Arrangør"), type: "text", admin: { width: "50%" } },
                        { name: "organizerUrl", label: t("Organiser website", "Arrangørens nettside"), type: "text", admin: { width: "50%", placeholder: "https://" }, validate: (value: string | null | undefined) => !value || /^https?:\/\//.test(value) || "Start the address with https://" },
                    ] },
                ] },
            ],
        },
        {
            slug: "hse-documents",
            labels: { singular: t("HSE document", "HSE-dokument"), plural: t("HSE documents", "HSE-dokumenter") },
            admin: {
                group: groups.hse,
                useAsTitle: "title",
                defaultColumns: ["title", "documentType", "language", "sectors", "_status"],
                description: t(
                    "Safety Data Sheets, safety guides and manuals shown on the Fish, Shrimp and Systems & Services pages. Add one entry per language; entries with the same title and market get an EN/ES toggle.",
                    "Sikkerhetsdatablad, sikkerhetsveiledninger og manualer som vises på sidene Fisk, Reker og Systemer og tjenester. Legg inn én oppføring per språk; oppføringer med samme tittel og marked får en EN/ES-veksler.",
                ),
            },
            versions: { drafts: true },
            access: { read: publishedOnly, create: authenticated, update: authenticated, delete: authenticated },
            fields: [
                { name: "title", label: t("Title", "Tittel"), type: "text", required: true, admin: { description: t("Use the same title for the English and Spanish version.", "Bruk samme tittel på engelsk og spansk versjon.") } },
                { name: "file", label: t("PDF file", "PDF-fil"), type: "upload", relationTo: "documents", required: true },
                { name: "documentType", label: t("Document type", "Dokumenttype"), type: "select", required: true, defaultValue: "sds", options: [{ label: t("Safety Data Sheet (SDS)", "Sikkerhetsdatablad (SDS)"), value: "sds" }, { label: t("Safety guide", "Sikkerhetsveiledning"), value: "safety-guide" }, { label: t("Best practice manual", "Beste praksis-manual"), value: "manual" }], admin: { position: "sidebar" } },
                { name: "language", label: t("Language", "Språk"), type: "select", required: true, defaultValue: "en", options: [{ label: "English", value: "en" }, { label: "Español", value: "es" }], admin: { position: "sidebar" } },
                { name: "sectors", label: t("Show on", "Vis på"), type: "select", hasMany: true, required: true, options: [{ label: t("Fish", "Fisk"), value: "fish" }, { label: t("Shrimp", "Reker"), value: "shrimp" }, { label: t("Systems & Services", "Systemer og tjenester"), value: "systems" }], admin: { position: "sidebar" } },
                { name: "market", label: t("Market", "Marked"), type: "text", admin: { position: "sidebar", description: t("Optional, e.g. Norway, Chile, Asia.", "Valgfritt, f.eks. Norge, Chile, Asia.") } },
            ],
        },
        {
            slug: "media",
            labels: { singular: t("Image", "Bilde"), plural: t("Images", "Bilder") },
            admin: { group: groups.library, description: t("Images used on Events & News.", "Bilder som brukes på arrangementer og nyheter.") },
            access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated },
            upload: { staticDir: "media", mimeTypes: ["image/*"] },
            fields: [{ name: "alt", label: t("Alt text", "Alternativ tekst"), type: "text", required: true, localized: true, admin: { description: t("Describe the image for people who cannot see it.", "Beskriv bildet for dem som ikke kan se det.") } }],
        },
        {
            slug: "documents",
            labels: { singular: t("PDF file", "PDF-fil"), plural: t("PDF files", "PDF-filer") },
            admin: { group: groups.library, description: t("Uploaded PDFs. Attach them to an HSE document to show them on the site.", "Opplastede PDF-er. Knytt dem til et HSE-dokument for å vise dem på nettstedet.") },
            access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated },
            upload: { staticDir: "media/documents", mimeTypes: ["application/pdf"] },
            fields: [],
        },
        {
            slug: "users",
            labels: { singular: t("User", "Bruker"), plural: t("Users", "Brukere") },
            admin: { group: groups.admin, useAsTitle: "email" },
            auth: true,
            access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
            fields: [],
        },
    ],
    globals: [
        {
            slug: "homepage-copy",
            label: t("Home", "Forside"),
            admin: { group: groups.pages, preview: () => "/", livePreview: { url: previewURL("homepage"), openByDefault: false }, description: t("Homepage content and media.", "Tekst øverst på forsiden.") },
            access: { read: () => true, update: authenticated },
            fields: [
                visualPreviewBridge,
                { name: "heroImage", label: "Hero image", type: "upload", relationTo: "media", admin: { description: "Used on the home page in all languages. Leave empty to use the default image." } },
                { name: "heroMission", label: t("Mission line", "Misjonslinje"), type: "textarea", localized: true, admin: { rows: 2, description: t("Leave empty to keep the current website text.", "La stå tomt for å beholde teksten som står på nettstedet nå.") } },
                { name: "heroIntroduction", label: t("Intro text", "Introduksjon"), type: "textarea", localized: true, admin: { rows: 3, description: t("Leave empty to keep the current website text.", "La stå tomt for å beholde teksten som står på nettstedet nå.") } },
                { name: "marketTitle", label: "Markets heading", type: "text", localized: true },
                { name: "marketEmployeeCount", label: "Employee count", type: "number", min: 0 },
                { name: "marketEmployees", label: "Employees label", type: "text", localized: true },
                { name: "marketCountries", label: "Countries label", type: "text", localized: true, admin: { description: "The country count is calculated from the market list." } },
                { name: "marketJointShare", label: "Joint venture share", type: "text" },
                { name: "marketJointVenture", label: "Joint venture label", type: "text", localized: true },
                { name: "marketPartners", label: "Partners", type: "text", localized: true },
                { name: "marketFish", label: "Fish legend", type: "text", localized: true },
                { name: "marketShrimp", label: "Shrimp legend", type: "text", localized: true },
                { name: "marketSummary", label: "Markets summary", type: "textarea", localized: true },
                { name: "quickNavTitle", label: "Section heading", type: "text", localized: true },
                { name: "quickNavIntro", label: "Section introduction", type: "textarea", localized: true },
                { name: "quickNavFishImage", label: "Fish image", type: "upload", relationTo: "media" },
                { name: "quickNavFishTitle", label: "Fish heading", type: "text", localized: true },
                { name: "quickNavFishCta", label: "Fish button", type: "text", localized: true },
                { name: "quickNavShrimpImage", label: "Shrimp image", type: "upload", relationTo: "media" },
                { name: "quickNavShrimpTitle", label: "Shrimp heading", type: "text", localized: true },
                { name: "quickNavShrimpCta", label: "Shrimp button", type: "text", localized: true },
                { name: "quickNavSystemsImage", label: "Systems image", type: "upload", relationTo: "media" },
                { name: "quickNavSystemsTitle", label: "Systems heading", type: "text", localized: true },
                { name: "quickNavSystemsCta", label: "Systems button", type: "text", localized: true },
            ],
        },
        ...pageGlobals,
        ...secondaryPages.map(page => ({
            slug: page.slug,
            label: page.title,
            access: { read: page.slug === "media-page" ? authenticated : () => true, update: authenticated },
            admin: { hidden: page.slug === "team-page", group: groups.pages, preview: () => page.path, livePreview: { url: previewURL(page.slug) } },
            fields: [bridgeField, { name: "heading", label: "Page heading", type: "text" as const, localized: true }],
        })),
        { slug: "interface-copy", label: "Shared button labels", admin: { group: groups.pages }, access: { read: () => true, update: authenticated }, fields: Object.entries(actionLabels).map(([name,label]) => ({ name, label, type: "text", localized: true })) },
        {
            slug: "events-news-copy",
            label: t("Events & News headings", "Overskrifter for nyheter"),
            admin: { group: groups.news, preview: () => "/about#events-news", livePreview: { url: previewURL("news-copy"), openByDefault: false }, description: t("Heading, intro and empty message of the Events & News block.", "Overskrift, intro og tom-melding for nyhetsblokken.") },
            access: { read: () => true, update: authenticated },
            fields: [
                visualPreviewBridge,
                { name: "title", label: t("Heading", "Overskrift"), type: "text", localized: true, defaultValue: "Events & News" },
                { name: "intro", label: t("Intro", "Introduksjon"), type: "textarea", localized: true, defaultValue: "Meet Aqua Pharma at events and meetings around the world.", admin: { rows: 2 } },
                { name: "empty", label: t("Message when there are no upcoming events", "Melding når det ikke er kommende arrangementer"), type: "text", localized: true, defaultValue: "More events to be announced." },
            ],
        },
    ],
    // On Vercel the file system is temporary, so images and PDFs go to Vercel Blob.
    // clientUploads sends files straight from the browser to Blob, which avoids
    // Vercel's 4.5 MB request limit for large PDFs. Locally (no token) files stay in /media.
    plugins: [vercelBlobStorage({
        enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
        // Migrations are also generated locally, where uploads use the filesystem.
        alwaysInsertFields: true,
        collections: { media: true, documents: true, videos: true },
        clientUploads: true,
        token: process.env.BLOB_READ_WRITE_TOKEN || "",
    })],
    typescript: { outputFile: path.resolve(process.cwd(), "src/payload-types.ts") },
});
