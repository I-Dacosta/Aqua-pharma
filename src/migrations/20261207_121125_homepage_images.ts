import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_copy" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "homepage_copy" ADD COLUMN "quick_nav_fish_image_id" integer;
  ALTER TABLE "homepage_copy" ADD COLUMN "quick_nav_shrimp_image_id" integer;
  ALTER TABLE "homepage_copy" ADD COLUMN "quick_nav_systems_image_id" integer;
  ALTER TABLE "homepage_copy" ADD CONSTRAINT "homepage_copy_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_copy" ADD CONSTRAINT "homepage_copy_quick_nav_fish_image_id_media_id_fk" FOREIGN KEY ("quick_nav_fish_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_copy" ADD CONSTRAINT "homepage_copy_quick_nav_shrimp_image_id_media_id_fk" FOREIGN KEY ("quick_nav_shrimp_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_copy" ADD CONSTRAINT "homepage_copy_quick_nav_systems_image_id_media_id_fk" FOREIGN KEY ("quick_nav_systems_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "homepage_copy_hero_image_idx" ON "homepage_copy" USING btree ("hero_image_id");
  CREATE INDEX "homepage_copy_quick_nav_fish_image_idx" ON "homepage_copy" USING btree ("quick_nav_fish_image_id");
  CREATE INDEX "homepage_copy_quick_nav_shrimp_image_idx" ON "homepage_copy" USING btree ("quick_nav_shrimp_image_id");
  CREATE INDEX "homepage_copy_quick_nav_systems_image_idx" ON "homepage_copy" USING btree ("quick_nav_systems_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_copy" DROP CONSTRAINT "homepage_copy_hero_image_id_media_id_fk";

  ALTER TABLE "homepage_copy" DROP CONSTRAINT "homepage_copy_quick_nav_fish_image_id_media_id_fk";

  ALTER TABLE "homepage_copy" DROP CONSTRAINT "homepage_copy_quick_nav_shrimp_image_id_media_id_fk";

  ALTER TABLE "homepage_copy" DROP CONSTRAINT "homepage_copy_quick_nav_systems_image_id_media_id_fk";

  DROP INDEX "homepage_copy_hero_image_idx";
  DROP INDEX "homepage_copy_quick_nav_fish_image_idx";
  DROP INDEX "homepage_copy_quick_nav_shrimp_image_idx";
  DROP INDEX "homepage_copy_quick_nav_systems_image_idx";
  ALTER TABLE "homepage_copy" DROP COLUMN "hero_image_id";
  ALTER TABLE "homepage_copy" DROP COLUMN "quick_nav_fish_image_id";
  ALTER TABLE "homepage_copy" DROP COLUMN "quick_nav_shrimp_image_id";
  ALTER TABLE "homepage_copy" DROP COLUMN "quick_nav_systems_image_id";`)
}
