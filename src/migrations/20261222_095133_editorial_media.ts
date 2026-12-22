import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "about_page" ADD COLUMN "hero_image2_id" integer;
  ALTER TABLE "about_page" ADD COLUMN "hero_image3_id" integer;
  ALTER TABLE "fish_page" ADD COLUMN "hero_image2_id" integer;
  ALTER TABLE "fish_page" ADD COLUMN "hero_image3_id" integer;
  ALTER TABLE "fish_page" ADD COLUMN "treatment_video2_id" integer;
  ALTER TABLE "fish_page" ADD COLUMN "treatment_video3_id" integer;
  ALTER TABLE "shrimp_page" ADD COLUMN "hero_image2_id" integer;
  ALTER TABLE "shrimp_page" ADD COLUMN "hero_image3_id" integer;
  ALTER TABLE "systems_page" ADD COLUMN "hero_image2_id" integer;
  ALTER TABLE "systems_page" ADD COLUMN "hero_image3_id" integer;
  ALTER TABLE "rd_page" ADD COLUMN "hero_image2_id" integer;
  ALTER TABLE "rd_page" ADD COLUMN "hero_image3_id" integer;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_image2_id_media_id_fk" FOREIGN KEY ("hero_image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_image3_id_media_id_fk" FOREIGN KEY ("hero_image3_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fish_page" ADD CONSTRAINT "fish_page_hero_image2_id_media_id_fk" FOREIGN KEY ("hero_image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fish_page" ADD CONSTRAINT "fish_page_hero_image3_id_media_id_fk" FOREIGN KEY ("hero_image3_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fish_page" ADD CONSTRAINT "fish_page_treatment_video2_id_videos_id_fk" FOREIGN KEY ("treatment_video2_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fish_page" ADD CONSTRAINT "fish_page_treatment_video3_id_videos_id_fk" FOREIGN KEY ("treatment_video3_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shrimp_page" ADD CONSTRAINT "shrimp_page_hero_image2_id_media_id_fk" FOREIGN KEY ("hero_image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shrimp_page" ADD CONSTRAINT "shrimp_page_hero_image3_id_media_id_fk" FOREIGN KEY ("hero_image3_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "systems_page" ADD CONSTRAINT "systems_page_hero_image2_id_media_id_fk" FOREIGN KEY ("hero_image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "systems_page" ADD CONSTRAINT "systems_page_hero_image3_id_media_id_fk" FOREIGN KEY ("hero_image3_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rd_page" ADD CONSTRAINT "rd_page_hero_image2_id_media_id_fk" FOREIGN KEY ("hero_image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rd_page" ADD CONSTRAINT "rd_page_hero_image3_id_media_id_fk" FOREIGN KEY ("hero_image3_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "about_page_hero_image2_idx" ON "about_page" USING btree ("hero_image2_id");
  CREATE INDEX "about_page_hero_image3_idx" ON "about_page" USING btree ("hero_image3_id");
  CREATE INDEX "fish_page_hero_image2_idx" ON "fish_page" USING btree ("hero_image2_id");
  CREATE INDEX "fish_page_hero_image3_idx" ON "fish_page" USING btree ("hero_image3_id");
  CREATE INDEX "fish_page_treatment_video2_idx" ON "fish_page" USING btree ("treatment_video2_id");
  CREATE INDEX "fish_page_treatment_video3_idx" ON "fish_page" USING btree ("treatment_video3_id");
  CREATE INDEX "shrimp_page_hero_image2_idx" ON "shrimp_page" USING btree ("hero_image2_id");
  CREATE INDEX "shrimp_page_hero_image3_idx" ON "shrimp_page" USING btree ("hero_image3_id");
  CREATE INDEX "systems_page_hero_image2_idx" ON "systems_page" USING btree ("hero_image2_id");
  CREATE INDEX "systems_page_hero_image3_idx" ON "systems_page" USING btree ("hero_image3_id");
  CREATE INDEX "rd_page_hero_image2_idx" ON "rd_page" USING btree ("hero_image2_id");
  CREATE INDEX "rd_page_hero_image3_idx" ON "rd_page" USING btree ("hero_image3_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "about_page" DROP CONSTRAINT "about_page_hero_image2_id_media_id_fk";

  ALTER TABLE "about_page" DROP CONSTRAINT "about_page_hero_image3_id_media_id_fk";

  ALTER TABLE "fish_page" DROP CONSTRAINT "fish_page_hero_image2_id_media_id_fk";

  ALTER TABLE "fish_page" DROP CONSTRAINT "fish_page_hero_image3_id_media_id_fk";

  ALTER TABLE "fish_page" DROP CONSTRAINT "fish_page_treatment_video2_id_videos_id_fk";

  ALTER TABLE "fish_page" DROP CONSTRAINT "fish_page_treatment_video3_id_videos_id_fk";

  ALTER TABLE "shrimp_page" DROP CONSTRAINT "shrimp_page_hero_image2_id_media_id_fk";

  ALTER TABLE "shrimp_page" DROP CONSTRAINT "shrimp_page_hero_image3_id_media_id_fk";

  ALTER TABLE "systems_page" DROP CONSTRAINT "systems_page_hero_image2_id_media_id_fk";

  ALTER TABLE "systems_page" DROP CONSTRAINT "systems_page_hero_image3_id_media_id_fk";

  ALTER TABLE "rd_page" DROP CONSTRAINT "rd_page_hero_image2_id_media_id_fk";

  ALTER TABLE "rd_page" DROP CONSTRAINT "rd_page_hero_image3_id_media_id_fk";

  DROP INDEX "about_page_hero_image2_idx";
  DROP INDEX "about_page_hero_image3_idx";
  DROP INDEX "fish_page_hero_image2_idx";
  DROP INDEX "fish_page_hero_image3_idx";
  DROP INDEX "fish_page_treatment_video2_idx";
  DROP INDEX "fish_page_treatment_video3_idx";
  DROP INDEX "shrimp_page_hero_image2_idx";
  DROP INDEX "shrimp_page_hero_image3_idx";
  DROP INDEX "systems_page_hero_image2_idx";
  DROP INDEX "systems_page_hero_image3_idx";
  DROP INDEX "rd_page_hero_image2_idx";
  DROP INDEX "rd_page_hero_image3_idx";
  ALTER TABLE "about_page" DROP COLUMN "hero_image2_id";
  ALTER TABLE "about_page" DROP COLUMN "hero_image3_id";
  ALTER TABLE "fish_page" DROP COLUMN "hero_image2_id";
  ALTER TABLE "fish_page" DROP COLUMN "hero_image3_id";
  ALTER TABLE "fish_page" DROP COLUMN "treatment_video2_id";
  ALTER TABLE "fish_page" DROP COLUMN "treatment_video3_id";
  ALTER TABLE "shrimp_page" DROP COLUMN "hero_image2_id";
  ALTER TABLE "shrimp_page" DROP COLUMN "hero_image3_id";
  ALTER TABLE "systems_page" DROP COLUMN "hero_image2_id";
  ALTER TABLE "systems_page" DROP COLUMN "hero_image3_id";
  ALTER TABLE "rd_page" DROP COLUMN "hero_image2_id";
  ALTER TABLE "rd_page" DROP COLUMN "hero_image3_id";`)
}
