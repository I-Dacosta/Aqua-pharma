// One-off after enabling drafts on events-news and hse-documents: entries
// created before drafts have no version rows, so the admin list showed them as
// empty. Re-saving each entry as published creates its first version.
// Run: set -a; source .env.local; set +a; PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload run scripts/backfill-versions.ts
import { getPayload } from "payload";
import config from "../src/payload.config";

const payload = await getPayload({ config });
for (const collection of ["events-news", "hse-documents"] as const) {
    const versions = await payload.findVersions({ collection, limit: 1 });
    if (versions.totalDocs > 0) { console.log(`skip  ${collection} — already has versions`); continue; }
    const docs = await payload.find({ collection, limit: 500, depth: 0, draft: false });
    for (const doc of docs.docs) {
        await payload.update({ collection, id: doc.id, data: { _status: "published" }, depth: 0 });
    }
    console.log(`saved ${docs.docs.length} ${collection}`);
}
process.exit(0);
