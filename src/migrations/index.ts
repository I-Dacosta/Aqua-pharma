import * as migration_20261202_113324_init from './20261202_113324_init';
import * as migration_20261202_113437_homepage_copy from './20261202_113437_homepage_copy';
import * as migration_20261202_141429_hse_documents from './20261202_141429_hse_documents';
import * as migration_20261203_091236_page_content from './20261203_091236_page_content';
import * as migration_20261203_093610_drafts_step1 from './20261203_093610_drafts_step1';
import * as migration_20261203_093636_drafts_step2_remove_status from './20261203_093636_drafts_step2_remove_status';
import * as migration_20261203_102424_blob_storage_fields from './20261203_102424_blob_storage_fields';
import * as migration_20261203_111828_homepage_quick_nav from './20261203_111828_homepage_quick_nav';
import * as migration_20261203_121326_homepage_markets from './20261203_121326_homepage_markets';
import * as migration_20261207_121125_homepage_images from './20261207_121125_homepage_images';
import * as migration_20261207_121635_concept_images from './20261207_121635_concept_images';
import * as migration_20261207_121818_other_page_images from './20261207_121818_other_page_images';
import * as migration_20261208_094646_visual_workspace from './20261208_094646_visual_workspace';
import * as migration_20261208_133334_restore_blob_metadata from './20261208_133334_restore_blob_metadata';
import * as migration_20261214_090020_design_note_anchor from './20261214_090020_design_note_anchor';
import * as migration_20261222_083943_explore_concepts_label from './20261222_083943_explore_concepts_label';
import * as migration_20261222_095133_editorial_media from './20261222_095133_editorial_media';

export const migrations = [
  {
    up: migration_20261202_113324_init.up,
    down: migration_20261202_113324_init.down,
    name: '20261202_113324_init',
  },
  {
    up: migration_20261202_113437_homepage_copy.up,
    down: migration_20261202_113437_homepage_copy.down,
    name: '20261202_113437_homepage_copy',
  },
  {
    up: migration_20261202_141429_hse_documents.up,
    down: migration_20261202_141429_hse_documents.down,
    name: '20261202_141429_hse_documents',
  },
  {
    up: migration_20261203_091236_page_content.up,
    down: migration_20261203_091236_page_content.down,
    name: '20261203_091236_page_content',
  },
  {
    up: migration_20261203_093610_drafts_step1.up,
    down: migration_20261203_093610_drafts_step1.down,
    name: '20261203_093610_drafts_step1',
  },
  {
    up: migration_20261203_093636_drafts_step2_remove_status.up,
    down: migration_20261203_093636_drafts_step2_remove_status.down,
    name: '20261203_093636_drafts_step2_remove_status',
  },
  {
    up: migration_20261203_102424_blob_storage_fields.up,
    down: migration_20261203_102424_blob_storage_fields.down,
    name: '20261203_102424_blob_storage_fields',
  },
  {
    up: migration_20261203_111828_homepage_quick_nav.up,
    down: migration_20261203_111828_homepage_quick_nav.down,
    name: '20261203_111828_homepage_quick_nav',
  },
  {
    up: migration_20261203_121326_homepage_markets.up,
    down: migration_20261203_121326_homepage_markets.down,
    name: '20261203_121326_homepage_markets',
  },
  {
    up: migration_20261207_121125_homepage_images.up,
    down: migration_20261207_121125_homepage_images.down,
    name: '20261207_121125_homepage_images',
  },
  {
    up: migration_20261207_121635_concept_images.up,
    down: migration_20261207_121635_concept_images.down,
    name: '20261207_121635_concept_images',
  },
  {
    up: migration_20261207_121818_other_page_images.up,
    down: migration_20261207_121818_other_page_images.down,
    name: '20261207_121818_other_page_images',
  },
  {
    up: migration_20261208_094646_visual_workspace.up,
    down: migration_20261208_094646_visual_workspace.down,
    name: '20261208_094646_visual_workspace',
  },
  {
    up: migration_20261208_133334_restore_blob_metadata.up,
    down: migration_20261208_133334_restore_blob_metadata.down,
    name: '20261208_133334_restore_blob_metadata',
  },
  {
    up: migration_20261214_090020_design_note_anchor.up,
    down: migration_20261214_090020_design_note_anchor.down,
    name: '20261214_090020_design_note_anchor',
  },
  {
    up: migration_20261222_083943_explore_concepts_label.up,
    down: migration_20261222_083943_explore_concepts_label.down,
    name: '20261222_083943_explore_concepts_label',
  },
  {
    up: migration_20261222_095133_editorial_media.up,
    down: migration_20261222_095133_editorial_media.down,
    name: '20261222_095133_editorial_media'
  },
];
