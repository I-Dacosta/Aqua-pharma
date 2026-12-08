# Payload setup

The Payload admin is at `/admin`. Page copy, Events & News, and selected page images are editable there. Some site text and images remain in the source files.

For local development, `docker compose --env-file .env.local -f compose.payload.yaml up -d --wait` starts PostgreSQL with a persistent Docker volume. Uploaded media is kept in the local `media/` directory. Neither the local secrets file nor uploaded media belongs in Git; back them up separately if they contain important content. To stop the database without deleting its data, run `docker compose --env-file .env.local -f compose.payload.yaml stop`.

1. Use Node.js `^22.23.5 || ^24.22.3 || >=26.13.1` and provision a PostgreSQL database.
2. Copy `.env.example` to `.env.local` and configure `DATABASE_URL` and a unique, long `PAYLOAD_SECRET`.
3. For Vercel, provision private Postgres and persistent Vercel Blob storage, and configure `DATABASE_URL`, `PAYLOAD_SECRET` and `BLOB_READ_WRITE_TOKEN` on the deployment. Without Blob, media is stored locally and will not persist on Vercel.
4. Run the committed migration in production with `PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload migrate`. Regenerate the Payload admin import map after changing admin components using `PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload generate:importmap`, then restart the development server and create the first admin user at `/admin`.
5. Add translated media alt text and Events & News items. Mark entries published to show them publicly. Dates and end dates determine whether events are upcoming or archived.

Run migrations against the intended database before deploying. The first admin user should be created before exposing a new installation publicly. Configure a Payload email adapter before relying on password-reset emails: the default adapter logs emails to the server console.

## Local database and content (added December 2026)

- Local Postgres runs from `compose.payload.yaml` (`docker compose -f compose.payload.yaml up -d`, port 55432). `.env.local` needs `POSTGRES_PASSWORD`, `DATABASE_URL` and `PAYLOAD_SECRET`.
- Schema changes go through migrations only: `push: false` is set in `src/payload.config.ts`. After changing the config run `PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload migrate:create <name>` and then `payload migrate`.
- `scripts/seed-events-news.ts` loads the existing press releases into Events & News (EN/ES/NO, with images). It skips titles that already exist:
  `set -a; source .env.local; set +a; PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload run scripts/seed-events-news.ts`
- **HSE documents** (group "HSE" in the admin): upload the PDF, choose type (SDS, safety guide, manual), sectors (Fish, Shrimp, Systems & Services), optional market and language (EN/ES), and set status to published. Entries with the same title and market are grouped on the site with an EN/ES toggle.

## Page copy (added December 2026)

All pages from the architecture brief have a global under **Pages** in the admin: Home, About Us, Aquaculture Health Concepts, Fish – Parasite Control, Shrimp – Pond Health, Systems & Services, R&D, Contact, plus Events & News headings.

- Every text field is localized (EN/ES/NO). Switch language with the locale selector at the top of the edit screen.
- A field left empty shows the copy from the source files for that language, so the site never shows a blank.
- On Fish, Shrimp and R&D each row under **Sections** belongs to one section of the page. Keep the section ID as it is.
- Home hero and quick-navigation images, concept-card images, About hero and team images, Fish/Shrimp/R&D/Systems header images, and news images can be selected from the image library. Other images, links, the dosing figures used by the selector and the page structure remain in code.
- Image fields work in normal and live-preview editing. In live preview, select an editable image to find its field; drag a file into the field's drop zone or choose an existing image. Add alt text and save the media, then save the page. A selected image is shared across locales; alt text is localized. The drop zone is in the editor panel, not on the page preview. Clear a selected image first to expose its drop zone again.
- `scripts/seed-page-content.ts` fills the globals with the current source copy. It only writes a language that has no text yet:
  `set -a; source .env.local; set +a; PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload run scripts/seed-page-content.ts`

## Admin for editors (added December 2026)

- **Start page:** one card per website page with "Edit text" and "View on site", quick actions (new event or news, upload HSE document, image library) and short tips. Code: `src/payload/admin/Dashboard.tsx`.
- **Branding:** Aqua Pharma logo on the login screen, mark in the navigation, tab titles end with "· Aqua Pharma admin". Styles: `src/app/(payload)/custom.css`.
- **Admin language:** English. Content can be edited in English, Spanish and Norwegian using the locale selector.
- **Forms:** page globals are split into tabs; every field says where it appears; section rows are collapsed and show their own title. Each page has a Preview button that opens it on the site.
- **Drafts and publishing:** Events & News and HSE documents use Payload's draft/publish flow (`Save draft` / `Publish changes`). Only published entries appear on the site. The old custom `status` field was migrated to `_status` (migrations `drafts_step1` and `drafts_step2_remove_status`).
- After pulling these migrations on an existing database, run `scripts/backfill-versions.ts` once so entries created before drafts appear in the admin lists:
  `set -a; source .env.local; set +a; PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload run scripts/backfill-versions.ts`

## Production on Vercel with Neon (added December 2026)

The `vercel-build` script (`scripts/vercel-build.sh`) runs on every Vercel deploy. When `DATABASE_URL` and `PAYLOAD_SECRET` are set it applies migrations and fills empty page copy and news before `next build`; without them it only builds the site.

One-time setup in the Vercel dashboard (project **aqua-pharma**):
1. **Storage → Create Database → Neon (Serverless Postgres).** Pick a region close to the visitors (e.g. Frankfurt, `fra1`) and connect it to the project for **Production** (add Preview only if previews should share the same data). This adds `DATABASE_URL`.
2. **Storage → Create → Blob**, connect it to the same environments. This adds `BLOB_READ_WRITE_TOKEN`; images and PDFs are then stored in Blob and uploaded directly from the browser (no 4.5 MB limit).
3. **Settings → Environment Variables → add `PAYLOAD_SECRET`** for the same environments, with a long random value (for example the output of `openssl rand -base64 48`). Use a different value from local development.
4. **Redeploy** (or merge to `main`). The build log shows "Payload: applying migrations".
5. Open `https://<your-domain>/admin` and create the first user.

## Visual editing

Open **Edit page** for the regular Payload form, or **Edit visually** for the same document alongside its page. Page changes and media assignments use the document's normal Save or Publish action. The page selector preserves the content locale. Privacy and Legal Notice link to external documents; they are not editable page templates.

- Click a page field to locate it in the form. Click a shared button label to change it across its uses in the selected language; **Save shared label** saves it independently from the page. The same labels are available under **Shared button labels**.
- Click an editable image or treatment video to choose from its library. Drop an image, MP4, or WebM onto the matching slot to open Payload's upload drawer. Drag an editable image onto another image on the same page to swap them. A built-in image is imported into the library the first time it is swapped.
- **HD fit** uses a 1920-pixel desktop viewport. **Full width** hides the inspector; **Show editor** restores it. On desktop the panel width control adjusts the split.
- Choose **Add note**, select a design element such as the menu or map, then **Save private note**. Notes include the document, target and locale. Signed-in users can review and resolve them under **Editorial / Developer notes**; they are never public page content.

Local verification: with the dev server at port 3002 and a localhost Postgres database, run `pnpm exec payload run scripts/check-visual-editor.ts`. It creates a temporary user, restores the shared test label and removes its test notes and media.
