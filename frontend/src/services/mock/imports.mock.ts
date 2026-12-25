// MOCK DATA: replace with Firebase import logs in the data phase.
import type { ImportRecord } from '@/types';

const DAY = 24 * 60 * 60 * 1000;
const BASE_TIME = Date.parse('2026-12-25T10:00:00+04:00');

export const buildMockImports = (): ImportRecord[] => {
  const now = BASE_TIME;
  return [
    { id: 'imp-6', fileName: 'outlet_master_dec_week4.xlsx', importedAt: new Date(now - 0.2 * DAY).toISOString(), importedBy: 'Admin User', totalRecords: 412, inserted: 18, updated: 386, skipped: 6, failed: 2, status: 'partial' },
    { id: 'imp-5', fileName: 'sharjah_routes_update.xlsx', importedAt: new Date(now - 2.4 * DAY).toISOString(), importedBy: 'Admin User', totalRecords: 96, inserted: 4, updated: 92, skipped: 0, failed: 0, status: 'completed' },
    { id: 'imp-4', fileName: 'new_outlets_mussafah.xls', importedAt: new Date(now - 5.1 * DAY).toISOString(), importedBy: 'Admin User', totalRecords: 37, inserted: 37, updated: 0, skipped: 0, failed: 0, status: 'completed' },
    { id: 'imp-3', fileName: 'outlet_master_dec_week2.xlsx', importedAt: new Date(now - 9.3 * DAY).toISOString(), importedBy: 'Admin User', totalRecords: 405, inserted: 11, updated: 371, skipped: 15, failed: 8, status: 'partial' },
    { id: 'imp-2', fileName: 'ajman_outlets_draft.xlsx', importedAt: new Date(now - 12.6 * DAY).toISOString(), importedBy: 'Admin User', totalRecords: 58, inserted: 0, updated: 0, skipped: 0, failed: 58, status: 'failed' },
    { id: 'imp-1', fileName: 'outlet_master_initial.xlsx', importedAt: new Date(now - 20.2 * DAY).toISOString(), importedBy: 'Admin User', totalRecords: 388, inserted: 388, updated: 0, skipped: 0, failed: 0, status: 'completed' },
  ];
};
