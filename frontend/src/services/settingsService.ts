import type { AdminProfile, AgencyInfo } from '@/types';
import { APP_CONFIG } from '@/utils/appConfig';
import { authService } from './authService';
import { simulateLatency } from './delay';

export const settingsService = {
  async getAgencyInfo(): Promise<AgencyInfo> {
    await simulateLatency(300);
    return {
      agencyName: APP_CONFIG.agencyName,
      legalName: '',
      tradeLicense: '',
      email: '',
      phone: '',
      address: '',
      emirate: 'Dubai',
    };
  },

  async getAdminProfile(): Promise<AdminProfile> {
    await simulateLatency(300);
    return { fullName: 'Admin User', email: authService.getSessionEmail(), phone: '', role: 'Administrator' };
  },

  // PLACEHOLDER: settings are not persisted until Firebase is connected.
  async save(): Promise<void> {
    await simulateLatency(500);
  },
};
