import type { FileValidationResult, ImportRecord } from '@/types';
import { APP_CONFIG } from '@/utils/appConfig';
import { buildMockImports } from './mock/imports.mock';
import { simulateLatency } from './delay';

export const ACCEPTED_EXTENSIONS = ['.xlsx', '.xls'];
export const ACCEPT_ATTRIBUTE =
  '.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel';

export const IMPORT_COLUMNS = [
  'Outlet Code',
  'Outlet Name',
  'Customer Hierarchy',
  'Channel Name',
  'Sub Channel Name',
  'Salesman Name',
  'Route Name',
  'Owner Name',
  'Owner Phone Number',
];

const imports = buildMockImports();

export const importService = {
  async getImportHistory(): Promise<ImportRecord[]> {
    await simulateLatency();
    return imports;
  },

  validateFile(file: File): FileValidationResult {
    const name = file.name.toLowerCase();
    if (!ACCEPTED_EXTENSIONS.some((ext) => name.endsWith(ext))) {
      return { valid: false, error: 'Only Excel files (.xlsx or .xls) are supported.' };
    }
    if (file.size === 0) return { valid: false, error: 'This file is empty.' };
    if (file.size > APP_CONFIG.maxImportFileSizeMb * 1024 * 1024) {
      return { valid: false, error: `File is larger than ${APP_CONFIG.maxImportFileSizeMb} MB.` };
    }
    return { valid: true, error: null };
  },

  // PLACEHOLDER: Excel parsing and upload will be implemented in a later phase.
  async startImport(): Promise<{ message: string }> {
    await simulateLatency(600);
    return { message: 'Excel processing will be enabled in the next phase.' };
  },
};
