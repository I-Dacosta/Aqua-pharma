import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "about_page" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "about_page" ADD COLUMN "team_image_id" integer;
  ALTER TABLE "systems_page" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_team_image_id_media_id_fk" FOREIGN KEY ("team_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "systems_page" ADD CONSTRAINT "systems_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "about_page_hero_image_idx" ON "about_page" USING btree ("hero_image_id");
  CREATE INDEX "about_page_team_image_idx" ON "about_page" USING btree ("team_image_id");
  CREATE INDEX "systems_page_hero_image_idx" ON "systems_page" USING btree ("hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "about_page" DROP CONSTRAINT "about_page_hero_image_id_media_id_fk";

  ALTER TABLE "about_page" DROP CONSTRAINT "about_page_team_image_id_media_id_fk";

  ALTER TABLE "systems_page" DROP CONSTRAINT "systems_page_hero_image_id_media_id_fk";

  DROP INDEX "about_page_hero_image_idx";
  DROP INDEX "about_page_team_image_idx";
  DROP INDEX "systems_page_hero_image_idx";
  ALTER TABLE "about_page" DROP COLUMN "hero_image_id";
  ALTER TABLE "about_page" DROP COLUMN "team_image_id";
  ALTER TABLE "systems_page" DROP COLUMN "hero_image_id";`)
}
