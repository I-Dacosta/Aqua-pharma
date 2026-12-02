import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import sharp from "sharp";
import path from "node:path";

const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user);
export default buildConfig({
    secret: process.env.PAYLOAD_SECRET || "",
    db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || "postgres://localhost:5432/aqua_pharma" } }),
    editor: lexicalEditor(),
    sharp,
    admin: { user: "users", importMap: { baseDir: path.resolve(process.cwd(), "src") } },
    localization: { locales: ["en", "es", "no"], defaultLocale: "en", fallback: true },
    collections: [
        { slug: "users", auth: true, access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated }, fields: [] },
        { slug: "media", access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated }, upload: { staticDir: "media", mimeTypes: ["image/*"] }, fields: [{ name: "alt", type: "text", required: true, localized: true }] },
        { slug: "events-news", admin: { useAsTitle: "title", defaultColumns: ["title", "type", "startsAt", "status"] }, access: { read: ({ req }) => req.user ? true : { status: { equals: "published" } }, create: authenticated, update: authenticated, delete: authenticated }, fields: [
            { name: "title", type: "text", required: true, localized: true },
            { name: "excerpt", type: "textarea", required: true, localized: true },
            { name: "type", type: "select", required: true, defaultValue: "event", options: [{ label: "Event", value: "event" }, { label: "R&D", value: "rd" }, { label: "Press", value: "press" }] },
            { name: "status", type: "select", required: true, defaultValue: "draft", options: ["draft", "published"] },
            { name: "startsAt", label: "Date", type: "date", required: true },
            { name: "endsAt", type: "date" },
            { name: "location", type: "text" }, { name: "organizer", type: "text" }, { name: "organizerUrl", type: "text" },
            { name: "image", type: "upload", relationTo: "media" },
        ] },
    ],
    globals: [{ slug: "homepage-copy", access: { read: () => true, update: authenticated }, fields: [
        { name: "heroMission", type: "textarea", localized: true },
        { name: "heroIntroduction", type: "textarea", localized: true },
    ] }, { slug: "events-news-copy", access: { read: () => true, update: authenticated }, fields: [
        { name: "title", type: "text", localized: true, defaultValue: "Events & News" },
        { name: "intro", type: "textarea", localized: true, defaultValue: "Meet Aqua Pharma at events and meetings around the world." },
        { name: "empty", type: "text", localized: true, defaultValue: "More events to be announced." },
    ] }],
    plugins: [vercelBlobStorage({ enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN), collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN || "" })],
    typescript: { outputFile: path.resolve(process.cwd(), "src/payload-types.ts") },
});
