import { type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "videos" ADD COLUMN IF NOT EXISTS "prefix" varchar DEFAULT '',
      ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
    ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "prefix" varchar DEFAULT '',
      ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
    ALTER TABLE "documents" ADD COLUMN IF NOT EXISTS "prefix" varchar DEFAULT '',
      ADD COLUMN IF NOT EXISTS "_objectkey" varchar;`)
}

export async function down(): Promise<void> {
  // Old app versions can ignore these columns. Dropping them loses the Blob locations.
}
