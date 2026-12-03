#!/bin/sh
# Vercel runs this through the "vercel-build" script in package.json.
# When the deployment has a database, apply Payload migrations and fill any
# empty page copy and news before building, so a new environment works on the
# first deploy. Without a database (for example a preview with no DB) it only
# builds the site, which then falls back to the copy in the source files.
set -e

if [ -n "$DATABASE_URL" ] && [ -n "$PAYLOAD_SECRET" ]; then
  export PAYLOAD_CONFIG_PATH=src/payload.config.ts
  echo "Payload: applying migrations"
  pnpm exec payload migrate < /dev/null
  echo "Payload: filling empty page copy"
  pnpm exec payload run scripts/seed-page-content.ts < /dev/null
  echo "Payload: adding existing news if missing"
  pnpm exec payload run scripts/seed-events-news.ts < /dev/null
else
  echo "Payload: DATABASE_URL or PAYLOAD_SECRET not set, skipping migrations and seeding"
fi

pnpm exec next build
