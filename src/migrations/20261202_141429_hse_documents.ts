import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_hse_documents_sectors" AS ENUM('fish', 'shrimp', 'systems');
  CREATE TYPE "public"."enum_hse_documents_document_type" AS ENUM('sds', 'safety-guide', 'manual');
  CREATE TYPE "public"."enum_hse_documents_language" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum_hse_documents_status" AS ENUM('draft', 'published');
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "hse_documents_sectors" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_hse_documents_sectors",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "hse_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"document_type" "enum_hse_documents_document_type" DEFAULT 'sds' NOT NULL,
  	"market" varchar,
  	"language" "enum_hse_documents_language" DEFAULT 'en' NOT NULL,
  	"file_id" integer NOT NULL,
  	"status" "enum_hse_documents_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "hse_documents_id" integer;
  ALTER TABLE "hse_documents_sectors" ADD CONSTRAINT "hse_documents_sectors_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."hse_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hse_documents" ADD CONSTRAINT "hse_documents_file_id_documents_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  CREATE INDEX "hse_documents_sectors_order_idx" ON "hse_documents_sectors" USING btree ("order");
  CREATE INDEX "hse_documents_sectors_parent_idx" ON "hse_documents_sectors" USING btree ("parent_id");
  CREATE INDEX "hse_documents_file_idx" ON "hse_documents" USING btree ("file_id");
  CREATE INDEX "hse_documents_updated_at_idx" ON "hse_documents" USING btree ("updated_at");
  CREATE INDEX "hse_documents_created_at_idx" ON "hse_documents" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_hse_documents_fk" FOREIGN KEY ("hse_documents_id") REFERENCES "public"."hse_documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  CREATE INDEX "payload_locked_documents_rels_hse_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("hse_documents_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "documents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "hse_documents_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "hse_documents" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "documents" CASCADE;
  DROP TABLE "hse_documents_sectors" CASCADE;
  DROP TABLE "hse_documents" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_hse_documents_fk";
  
  DROP INDEX "payload_locked_documents_rels_documents_id_idx";
  DROP INDEX "payload_locked_documents_rels_hse_documents_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "documents_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "hse_documents_id";
  DROP TYPE "public"."enum_hse_documents_sectors";
  DROP TYPE "public"."enum_hse_documents_document_type";
  DROP TYPE "public"."enum_hse_documents_language";
  DROP TYPE "public"."enum_hse_documents_status";`)
}
