import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "design_notes" ADD COLUMN "anchor_region" varchar;
  ALTER TABLE "design_notes" ADD COLUMN "anchor_element" varchar;
  ALTER TABLE "design_notes" ADD COLUMN "anchor_x" numeric;
  ALTER TABLE "design_notes" ADD COLUMN "anchor_y" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "design_notes" DROP COLUMN "anchor_region";
  ALTER TABLE "design_notes" DROP COLUMN "anchor_element";
  ALTER TABLE "design_notes" DROP COLUMN "anchor_x";
  ALTER TABLE "design_notes" DROP COLUMN "anchor_y";`)
}
