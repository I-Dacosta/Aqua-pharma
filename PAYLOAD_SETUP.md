# Payload setup

The Payload admin is at `/admin`. Events and news entries, the Events & News heading, intro and empty-state text, and the homepage hero mission and introduction are editable there. Other website text remains in the existing source files.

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
