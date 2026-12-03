import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "events_news" DROP COLUMN "status";
  ALTER TABLE "_events_news_v" DROP COLUMN "version_status";
  ALTER TABLE "hse_documents" DROP COLUMN "status";
  ALTER TABLE "_hse_documents_v" DROP COLUMN "version_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "events_news" ADD COLUMN "status" "enum_events_news_status" DEFAULT 'draft';
  ALTER TABLE "_events_news_v" ADD COLUMN "version_status" "enum__events_news_v_version_status" DEFAULT 'draft';
  ALTER TABLE "hse_documents" ADD COLUMN "status" "enum_hse_documents_status" DEFAULT 'draft';
  ALTER TABLE "_hse_documents_v" ADD COLUMN "version_status" "enum__hse_documents_v_version_status" DEFAULT 'draft';`)
}
