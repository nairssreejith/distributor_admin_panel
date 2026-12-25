import type { AdminProfile, AgencyInfo } from '@/types';
import { APP_CONFIG } from '@/utils/appConfig';
import { simulateLatency } from './delay';
import { auth } from './firebase/config';
import { authService } from './authService';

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
    const user = auth.currentUser;
    if (!user) throw new Error('You are not signed in.');
    const admin = await authService.getAdminRecord(user.uid);
    return {
      uid: user.uid,
      fullName: admin?.displayName ?? '',
      email: user.email ?? admin?.email ?? '',
      phone: admin?.phone ?? '',
      role: admin?.role === 'admin' ? 'Administrator' : 'No access',
      isActive: admin?.isActive === true,
    };
  },

  // PLACEHOLDER: agency settings are not persisted yet.
  async save(): Promise<void> {
    await simulateLatency(500);
  },
};
