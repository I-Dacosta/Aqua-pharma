import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_title" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_intro" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_fish_title" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_fish_cta" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_shrimp_title" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_shrimp_cta" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_systems_title" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "quick_nav_systems_cta" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_title";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_intro";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_fish_title";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_fish_cta";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_shrimp_title";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_shrimp_cta";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_systems_title";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "quick_nav_systems_cta";`)
}
