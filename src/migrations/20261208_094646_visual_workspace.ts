import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_design_notes_status" AS ENUM('open', 'resolved');
  CREATE TABLE "design_notes" (
    "id" serial PRIMARY KEY NOT NULL,
    "page" varchar NOT NULL,
    "target" varchar NOT NULL,
    "locale" varchar NOT NULL,
    "note" varchar NOT NULL,
    "status" "enum_design_notes_status" DEFAULT 'open' NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "videos" (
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

  CREATE TABLE "team_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "team_page_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "media_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "media_page_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "pioneering_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "pioneering_page_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "sustainability_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "sustainability_page_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "press_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "press_page_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "cookies_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "cookies_page_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "bath_product" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "bath_product_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "water_product" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "water_product_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "dosing_product" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "dosing_product_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "release_trials_of_pioneering_new_ant" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "release_trials_of_pioneering_new_ant_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "release_seatru_kicks_off_with_2_year" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "release_seatru_kicks_off_with_2_year_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "release_aqua_pharma_expands_opens_ne" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "release_aqua_pharma_expands_opens_ne_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "release_breeze_concept_wins_european" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "release_breeze_concept_wins_european_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "release_aqua_pharma_invests_in_start" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "release_aqua_pharma_invests_in_start_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "release_stronger_together_a_new_gove" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "release_stronger_together_a_new_gove_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "interface_copy" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "interface_copy_locales" (
    "contact" varchar,
    "local_expert" varchar,
    "all_news" varchar,
    "organiser" varchar,
    "meet" varchar,
    "read_share" varchar,
    "team" varchar,
    "factsheet" varchar,
    "fish" varchar,
    "shrimp" varchar,
    "submit" varchar,
    "dosing" varchar,
    "hse" varchar,
    "share" varchar,
    "release" varchar,
    "original" varchar,
    "news_back" varchar,
    "press_back" varchar,
    "cookie_settings" varchar,
    "save_cookies" varchar,
    "accept_cookies" varchar,
    "necessary_cookies" varchar,
    "customise_cookies" varchar,
    "close" varchar,
    "cage" varchar,
    "wellboat" varchar,
    "standard" varchar,
    "high" varchar,
    "chapter" varchar,
    "back_home" varchar,
    "innovation" varchar,
    "about" varchar,
    "solar" varchar,
    "team_contact" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "design_notes_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "videos_id" integer;
  ALTER TABLE "fish_page" ADD COLUMN "treatment_video_id" integer;
  ALTER TABLE "team_page_locales" ADD CONSTRAINT "team_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_page_locales" ADD CONSTRAINT "media_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pioneering_page_locales" ADD CONSTRAINT "pioneering_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pioneering_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sustainability_page_locales" ADD CONSTRAINT "sustainability_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sustainability_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "press_page_locales" ADD CONSTRAINT "press_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."press_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cookies_page_locales" ADD CONSTRAINT "cookies_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cookies_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bath_product_locales" ADD CONSTRAINT "bath_product_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bath_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "water_product_locales" ADD CONSTRAINT "water_product_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."water_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "dosing_product_locales" ADD CONSTRAINT "dosing_product_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."dosing_product"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "release_trials_of_pioneering_new_ant_locales" ADD CONSTRAINT "release_trials_of_pioneering_new_ant_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."release_trials_of_pioneering_new_ant"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "release_seatru_kicks_off_with_2_year_locales" ADD CONSTRAINT "release_seatru_kicks_off_with_2_year_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."release_seatru_kicks_off_with_2_year"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "release_aqua_pharma_expands_opens_ne_locales" ADD CONSTRAINT "release_aqua_pharma_expands_opens_ne_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."release_aqua_pharma_expands_opens_ne"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "release_breeze_concept_wins_european_locales" ADD CONSTRAINT "release_breeze_concept_wins_european_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."release_breeze_concept_wins_european"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "release_aqua_pharma_invests_in_start_locales" ADD CONSTRAINT "release_aqua_pharma_invests_in_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."release_aqua_pharma_invests_in_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "release_stronger_together_a_new_gove_locales" ADD CONSTRAINT "release_stronger_together_a_new_gove_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."release_stronger_together_a_new_gove"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "interface_copy_locales" ADD CONSTRAINT "interface_copy_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."interface_copy"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "design_notes_updated_at_idx" ON "design_notes" USING btree ("updated_at");
  CREATE INDEX "design_notes_created_at_idx" ON "design_notes" USING btree ("created_at");
  CREATE INDEX "videos_updated_at_idx" ON "videos" USING btree ("updated_at");
  CREATE INDEX "videos_created_at_idx" ON "videos" USING btree ("created_at");
  CREATE UNIQUE INDEX "videos_filename_idx" ON "videos" USING btree ("filename");
  CREATE UNIQUE INDEX "team_page_locales_locale_parent_id_unique" ON "team_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_page_locales_parent_id_idx" ON "team_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "media_page_locales_locale_parent_id_unique" ON "media_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_page_locales_parent_id_idx" ON "media_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pioneering_page_locales_locale_parent_id_unique" ON "pioneering_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pioneering_page_locales_parent_id_idx" ON "pioneering_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "sustainability_page_locales_locale_parent_id_unique" ON "sustainability_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "sustainability_page_locales_parent_id_idx" ON "sustainability_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "press_page_locales_locale_parent_id_unique" ON "press_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "press_page_locales_parent_id_idx" ON "press_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cookies_page_locales_locale_parent_id_unique" ON "cookies_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cookies_page_locales_parent_id_idx" ON "cookies_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "bath_product_locales_locale_parent_id_unique" ON "bath_product_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "bath_product_locales_parent_id_idx" ON "bath_product_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "water_product_locales_locale_parent_id_unique" ON "water_product_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "water_product_locales_parent_id_idx" ON "water_product_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "dosing_product_locales_locale_parent_id_unique" ON "dosing_product_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "dosing_product_locales_parent_id_idx" ON "dosing_product_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "release_trials_of_pioneering_new_ant_locales_locale_parent_i" ON "release_trials_of_pioneering_new_ant_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "release_trials_of_pioneering_new_ant_locales_parent_id_idx" ON "release_trials_of_pioneering_new_ant_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "release_seatru_kicks_off_with_2_year_locales_locale_parent_i" ON "release_seatru_kicks_off_with_2_year_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "release_seatru_kicks_off_with_2_year_locales_parent_id_idx" ON "release_seatru_kicks_off_with_2_year_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "release_aqua_pharma_expands_opens_ne_locales_locale_parent_i" ON "release_aqua_pharma_expands_opens_ne_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "release_aqua_pharma_expands_opens_ne_locales_parent_id_idx" ON "release_aqua_pharma_expands_opens_ne_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "release_breeze_concept_wins_european_locales_locale_parent_i" ON "release_breeze_concept_wins_european_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "release_breeze_concept_wins_european_locales_parent_id_idx" ON "release_breeze_concept_wins_european_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "release_aqua_pharma_invests_in_start_locales_locale_parent_i" ON "release_aqua_pharma_invests_in_start_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "release_aqua_pharma_invests_in_start_locales_parent_id_idx" ON "release_aqua_pharma_invests_in_start_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "release_stronger_together_a_new_gove_locales_locale_parent_i" ON "release_stronger_together_a_new_gove_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "release_stronger_together_a_new_gove_locales_parent_id_idx" ON "release_stronger_together_a_new_gove_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "interface_copy_locales_locale_parent_id_unique" ON "interface_copy_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "interface_copy_locales_parent_id_idx" ON "interface_copy_locales" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_design_notes_fk" FOREIGN KEY ("design_notes_id") REFERENCES "public"."design_notes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fish_page" ADD CONSTRAINT "fish_page_treatment_video_id_videos_id_fk" FOREIGN KEY ("treatment_video_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_design_notes_id_idx" ON "payload_locked_documents_rels" USING btree ("design_notes_id");
  CREATE INDEX "payload_locked_documents_rels_videos_id_idx" ON "payload_locked_documents_rels" USING btree ("videos_id");
  CREATE INDEX "fish_page_treatment_video_idx" ON "fish_page" USING btree ("treatment_video_id");
  ALTER TABLE "media" DROP COLUMN "_objectkey";
  ALTER TABLE "documents" DROP COLUMN "_objectkey";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "design_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "videos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pioneering_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pioneering_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sustainability_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sustainability_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "press_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "press_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cookies_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cookies_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bath_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bath_product_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "water_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "water_product_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "dosing_product" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "dosing_product_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_trials_of_pioneering_new_ant" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_trials_of_pioneering_new_ant_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_seatru_kicks_off_with_2_year" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_seatru_kicks_off_with_2_year_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_aqua_pharma_expands_opens_ne" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_aqua_pharma_expands_opens_ne_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_breeze_concept_wins_european" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_breeze_concept_wins_european_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_aqua_pharma_invests_in_start" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_aqua_pharma_invests_in_start_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_stronger_together_a_new_gove" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "release_stronger_together_a_new_gove_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "interface_copy" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "interface_copy_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "design_notes" CASCADE;
  DROP TABLE "videos" CASCADE;
  DROP TABLE "team_page" CASCADE;
  DROP TABLE "team_page_locales" CASCADE;
  DROP TABLE "media_page" CASCADE;
  DROP TABLE "media_page_locales" CASCADE;
  DROP TABLE "pioneering_page" CASCADE;
  DROP TABLE "pioneering_page_locales" CASCADE;
  DROP TABLE "sustainability_page" CASCADE;
  DROP TABLE "sustainability_page_locales" CASCADE;
  DROP TABLE "press_page" CASCADE;
  DROP TABLE "press_page_locales" CASCADE;
  DROP TABLE "cookies_page" CASCADE;
  DROP TABLE "cookies_page_locales" CASCADE;
  DROP TABLE "bath_product" CASCADE;
  DROP TABLE "bath_product_locales" CASCADE;
  DROP TABLE "water_product" CASCADE;
  DROP TABLE "water_product_locales" CASCADE;
  DROP TABLE "dosing_product" CASCADE;
  DROP TABLE "dosing_product_locales" CASCADE;
  DROP TABLE "release_trials_of_pioneering_new_ant" CASCADE;
  DROP TABLE "release_trials_of_pioneering_new_ant_locales" CASCADE;
  DROP TABLE "release_seatru_kicks_off_with_2_year" CASCADE;
  DROP TABLE "release_seatru_kicks_off_with_2_year_locales" CASCADE;
  DROP TABLE "release_aqua_pharma_expands_opens_ne" CASCADE;
  DROP TABLE "release_aqua_pharma_expands_opens_ne_locales" CASCADE;
  DROP TABLE "release_breeze_concept_wins_european" CASCADE;
  DROP TABLE "release_breeze_concept_wins_european_locales" CASCADE;
  DROP TABLE "release_aqua_pharma_invests_in_start" CASCADE;
  DROP TABLE "release_aqua_pharma_invests_in_start_locales" CASCADE;
  DROP TABLE "release_stronger_together_a_new_gove" CASCADE;
  DROP TABLE "release_stronger_together_a_new_gove_locales" CASCADE;
  DROP TABLE "interface_copy" CASCADE;
  DROP TABLE "interface_copy_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_design_notes_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_videos_fk";

  ALTER TABLE "fish_page" DROP CONSTRAINT "fish_page_treatment_video_id_videos_id_fk";

  DROP INDEX "payload_locked_documents_rels_design_notes_id_idx";
  DROP INDEX "payload_locked_documents_rels_videos_id_idx";
  DROP INDEX "fish_page_treatment_video_idx";
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "documents" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "design_notes_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "videos_id";
  ALTER TABLE "fish_page" DROP COLUMN "treatment_video_id";
  DROP TYPE "public"."enum_design_notes_status";`)
}
