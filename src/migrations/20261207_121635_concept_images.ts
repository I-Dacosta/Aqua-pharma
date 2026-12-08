import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "concepts_page" ADD COLUMN "fish_image_id" integer;
  ALTER TABLE "concepts_page" ADD COLUMN "shrimp_image_id" integer;
  ALTER TABLE "fish_page" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "shrimp_page" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "rd_page" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "concepts_page" ADD CONSTRAINT "concepts_page_fish_image_id_media_id_fk" FOREIGN KEY ("fish_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "concepts_page" ADD CONSTRAINT "concepts_page_shrimp_image_id_media_id_fk" FOREIGN KEY ("shrimp_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fish_page" ADD CONSTRAINT "fish_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shrimp_page" ADD CONSTRAINT "shrimp_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rd_page" ADD CONSTRAINT "rd_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "concepts_page_fish_image_idx" ON "concepts_page" USING btree ("fish_image_id");
  CREATE INDEX "concepts_page_shrimp_image_idx" ON "concepts_page" USING btree ("shrimp_image_id");
  CREATE INDEX "fish_page_hero_image_idx" ON "fish_page" USING btree ("hero_image_id");
  CREATE INDEX "shrimp_page_hero_image_idx" ON "shrimp_page" USING btree ("hero_image_id");
  CREATE INDEX "rd_page_hero_image_idx" ON "rd_page" USING btree ("hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "concepts_page" DROP CONSTRAINT "concepts_page_fish_image_id_media_id_fk";

  ALTER TABLE "concepts_page" DROP CONSTRAINT "concepts_page_shrimp_image_id_media_id_fk";

  ALTER TABLE "fish_page" DROP CONSTRAINT "fish_page_hero_image_id_media_id_fk";

  ALTER TABLE "shrimp_page" DROP CONSTRAINT "shrimp_page_hero_image_id_media_id_fk";

  ALTER TABLE "rd_page" DROP CONSTRAINT "rd_page_hero_image_id_media_id_fk";

  DROP INDEX "concepts_page_fish_image_idx";
  DROP INDEX "concepts_page_shrimp_image_idx";
  DROP INDEX "fish_page_hero_image_idx";
  DROP INDEX "shrimp_page_hero_image_idx";
  DROP INDEX "rd_page_hero_image_idx";
  ALTER TABLE "concepts_page" DROP COLUMN "fish_image_id";
  ALTER TABLE "concepts_page" DROP COLUMN "shrimp_image_id";
  ALTER TABLE "fish_page" DROP COLUMN "hero_image_id";
  ALTER TABLE "shrimp_page" DROP COLUMN "hero_image_id";
  ALTER TABLE "rd_page" DROP COLUMN "hero_image_id";`)
}
