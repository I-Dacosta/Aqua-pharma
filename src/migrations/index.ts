import * as migration_20261202_113324_init from './20261202_113324_init';
import * as migration_20261202_113437_homepage_copy from './20261202_113437_homepage_copy';
import * as migration_20261202_141429_hse_documents from './20261202_141429_hse_documents';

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
    name: '20261202_141429_hse_documents'
  },
];
