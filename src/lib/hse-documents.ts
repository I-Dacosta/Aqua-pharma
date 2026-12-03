import { getPayload } from "payload";
import config from "@/payload.config";

export type HseSector = "fish" | "shrimp" | "systems";
export type HseDocumentFile = { language: "en" | "es"; url: string; filename?: string; filesize?: number };
export type HseDocumentGroup = { key: string; title: string; documentType: string; market?: string; files: HseDocumentFile[] };

// Published HSE documents for one sector, grouped so EN/ES versions of the
// same title and market sit behind one language toggle.
export async function getHseDocuments(sector: HseSector): Promise<HseDocumentGroup[]> {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return [];
    try {
        const payload = await getPayload({ config });
        const result = await payload.find({ collection: "hse-documents", where: { and: [{ _status: { equals: "published" } }, { sectors: { contains: sector } }] }, sort: "title", limit: 200, depth: 1, overrideAccess: false });
        const groups = new Map<string, HseDocumentGroup>();
        for (const raw of result.docs) {
            const doc = raw as unknown as Record<string, unknown>;
            const file = typeof doc.file === "object" && doc.file ? doc.file as Record<string, unknown> : undefined;
            if (!file?.url) continue;
            const title = String(doc.title ?? "");
            const market = doc.market ? String(doc.market) : undefined;
            const key = `${title}::${market ?? ""}`;
            const group = groups.get(key) ?? { key, title, documentType: String(doc.documentType ?? "sds"), market, files: [] };
            group.files.push({ language: doc.language === "es" ? "es" : "en", url: String(file.url), filename: file.filename ? String(file.filename) : undefined, filesize: typeof file.filesize === "number" ? file.filesize : undefined });
            groups.set(key, group);
        }
        return [...groups.values()];
    } catch (error) {
        console.error("Unable to load HSE documents from Payload", error);
        return [];
    }
}
