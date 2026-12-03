import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_copy" ADD COLUMN "market_employee_count" numeric;
  ALTER TABLE "homepage_copy" ADD COLUMN "market_joint_share" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_title" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_employees" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_countries" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_joint_venture" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_partners" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_fish" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_shrimp" varchar;
  ALTER TABLE "homepage_copy_locales" ADD COLUMN "market_summary" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_copy" DROP COLUMN "market_employee_count";
  ALTER TABLE "homepage_copy" DROP COLUMN "market_joint_share";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_title";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_employees";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_countries";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_joint_venture";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_partners";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_fish";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_shrimp";
  ALTER TABLE "homepage_copy_locales" DROP COLUMN "market_summary";`)
}
