import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum__events_news_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_news_v_version_type" AS ENUM('event', 'rd', 'press');
  CREATE TYPE "public"."enum__events_news_v_published_locale" AS ENUM('en', 'es', 'no');
  CREATE TYPE "public"."enum__hse_documents_v_version_sectors" AS ENUM('fish', 'shrimp', 'systems');
  CREATE TYPE "public"."enum__hse_documents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__hse_documents_v_version_document_type" AS ENUM('sds', 'safety-guide', 'manual');
  CREATE TYPE "public"."enum__hse_documents_v_version_language" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum__hse_documents_v_published_locale" AS ENUM('en', 'es', 'no');
  CREATE TABLE "_events_news_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_status" "enum__events_news_v_version_status" DEFAULT 'draft',
  	"version_image_id" integer,
  	"version_type" "enum__events_news_v_version_type" DEFAULT 'event',
  	"version_starts_at" timestamp(3) with time zone,
  	"version_ends_at" timestamp(3) with time zone,
  	"version_location" varchar,
  	"version_organizer" varchar,
  	"version_organizer_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_news_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__events_news_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_events_news_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_hse_documents_v_version_sectors" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__hse_documents_v_version_sectors",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_hse_documents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_status" "enum__hse_documents_v_version_status" DEFAULT 'draft',
  	"version_file_id" integer,
  	"version_document_type" "enum__hse_documents_v_version_document_type" DEFAULT 'sds',
  	"version_language" "enum__hse_documents_v_version_language" DEFAULT 'en',
  	"version_market" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__hse_documents_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__hse_documents_v_published_locale",
  	"latest" boolean
  );
  
  ALTER TABLE "hse_documents" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "document_type" DROP NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "language" DROP NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "file_id" DROP NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "status" DROP NOT NULL;
  ALTER TABLE "events_news" ALTER COLUMN "type" DROP NOT NULL;
  ALTER TABLE "events_news" ALTER COLUMN "status" DROP NOT NULL;
  ALTER TABLE "events_news" ALTER COLUMN "starts_at" DROP NOT NULL;
  ALTER TABLE "events_news_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "events_news_locales" ALTER COLUMN "excerpt" DROP NOT NULL;
  ALTER TABLE "hse_documents" ADD COLUMN "_status" "enum_hse_documents_status" DEFAULT 'draft';
  ALTER TABLE "events_news" ADD COLUMN "_status" "enum_events_news_status" DEFAULT 'draft';
  ALTER TABLE "_events_news_v" ADD CONSTRAINT "_events_news_v_parent_id_events_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events_news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_news_v" ADD CONSTRAINT "_events_news_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_news_v_locales" ADD CONSTRAINT "_events_news_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hse_documents_v_version_sectors" ADD CONSTRAINT "_hse_documents_v_version_sectors_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_hse_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hse_documents_v" ADD CONSTRAINT "_hse_documents_v_parent_id_hse_documents_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."hse_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hse_documents_v" ADD CONSTRAINT "_hse_documents_v_version_file_id_documents_id_fk" FOREIGN KEY ("version_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "_events_news_v_parent_idx" ON "_events_news_v" USING btree ("parent_id");
  CREATE INDEX "_events_news_v_version_version_image_idx" ON "_events_news_v" USING btree ("version_image_id");
  CREATE INDEX "_events_news_v_version_version_updated_at_idx" ON "_events_news_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_news_v_version_version_created_at_idx" ON "_events_news_v" USING btree ("version_created_at");
  CREATE INDEX "_events_news_v_version_version__status_idx" ON "_events_news_v" USING btree ("version__status");
  CREATE INDEX "_events_news_v_created_at_idx" ON "_events_news_v" USING btree ("created_at");
  CREATE INDEX "_events_news_v_updated_at_idx" ON "_events_news_v" USING btree ("updated_at");
  CREATE INDEX "_events_news_v_snapshot_idx" ON "_events_news_v" USING btree ("snapshot");
  CREATE INDEX "_events_news_v_published_locale_idx" ON "_events_news_v" USING btree ("published_locale");
  CREATE INDEX "_events_news_v_latest_idx" ON "_events_news_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_events_news_v_locales_locale_parent_id_unique" ON "_events_news_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_news_v_locales_parent_id_idx" ON "_events_news_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_hse_documents_v_version_sectors_order_idx" ON "_hse_documents_v_version_sectors" USING btree ("order");
  CREATE INDEX "_hse_documents_v_version_sectors_parent_idx" ON "_hse_documents_v_version_sectors" USING btree ("parent_id");
  CREATE INDEX "_hse_documents_v_parent_idx" ON "_hse_documents_v" USING btree ("parent_id");
  CREATE INDEX "_hse_documents_v_version_version_file_idx" ON "_hse_documents_v" USING btree ("version_file_id");
  CREATE INDEX "_hse_documents_v_version_version_updated_at_idx" ON "_hse_documents_v" USING btree ("version_updated_at");
  CREATE INDEX "_hse_documents_v_version_version_created_at_idx" ON "_hse_documents_v" USING btree ("version_created_at");
  CREATE INDEX "_hse_documents_v_version_version__status_idx" ON "_hse_documents_v" USING btree ("version__status");
  CREATE INDEX "_hse_documents_v_created_at_idx" ON "_hse_documents_v" USING btree ("created_at");
  CREATE INDEX "_hse_documents_v_updated_at_idx" ON "_hse_documents_v" USING btree ("updated_at");
  CREATE INDEX "_hse_documents_v_snapshot_idx" ON "_hse_documents_v" USING btree ("snapshot");
  CREATE INDEX "_hse_documents_v_published_locale_idx" ON "_hse_documents_v" USING btree ("published_locale");
  CREATE INDEX "_hse_documents_v_latest_idx" ON "_hse_documents_v" USING btree ("latest");
  CREATE INDEX "hse_documents__status_idx" ON "hse_documents" USING btree ("_status");
  CREATE INDEX "events_news__status_idx" ON "events_news" USING btree ("_status");`)

  // Carry the old custom status over to Payload's draft/publish status so
  // already published entries stay visible on the site.
  await db.execute(sql`
  UPDATE "events_news" SET "_status" = "status"::text::"enum_events_news_status" WHERE "status" IS NOT NULL;
  UPDATE "hse_documents" SET "_status" = "status"::text::"enum_hse_documents_status" WHERE "status" IS NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_events_news_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_news_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_hse_documents_v_version_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_hse_documents_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_events_news_v" CASCADE;
  DROP TABLE "_events_news_v_locales" CASCADE;
  DROP TABLE "_hse_documents_v_version_sectors" CASCADE;
  DROP TABLE "_hse_documents_v" CASCADE;
  DROP INDEX "events_news__status_idx";
  DROP INDEX "hse_documents__status_idx";
  ALTER TABLE "events_news" ALTER COLUMN "status" SET NOT NULL;
  ALTER TABLE "events_news" ALTER COLUMN "type" SET NOT NULL;
  ALTER TABLE "events_news" ALTER COLUMN "starts_at" SET NOT NULL;
  ALTER TABLE "events_news_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "events_news_locales" ALTER COLUMN "excerpt" SET NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "status" SET NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "file_id" SET NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "document_type" SET NOT NULL;
  ALTER TABLE "hse_documents" ALTER COLUMN "language" SET NOT NULL;
  ALTER TABLE "events_news" DROP COLUMN "_status";
  ALTER TABLE "hse_documents" DROP COLUMN "_status";
  DROP TYPE "public"."enum__events_news_v_version_status";
  DROP TYPE "public"."enum__events_news_v_version_type";
  DROP TYPE "public"."enum__events_news_v_published_locale";
  DROP TYPE "public"."enum__hse_documents_v_version_sectors";
  DROP TYPE "public"."enum__hse_documents_v_version_status";
  DROP TYPE "public"."enum__hse_documents_v_version_document_type";
  DROP TYPE "public"."enum__hse_documents_v_version_language";
  DROP TYPE "public"."enum__hse_documents_v_published_locale";`)
}
