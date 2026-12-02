import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "homepage_copy" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_copy_locales" (
  	"hero_mission" varchar,
  	"hero_introduction" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "homepage_copy_locales" ADD CONSTRAINT "homepage_copy_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_copy"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "homepage_copy_locales_locale_parent_id_unique" ON "homepage_copy_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_copy_locales_parent_id_idx" ON "homepage_copy_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "homepage_copy" CASCADE;
  DROP TABLE "homepage_copy_locales" CASCADE;`)
}
