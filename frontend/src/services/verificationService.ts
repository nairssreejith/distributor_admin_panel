import type { Outlet } from '@/types';
import { simulateLatency } from './delay';

export const verificationService = {
  // PLACEHOLDER: will verify the whole shop (details, owner, photo) in one write once Firebase is connected.
  async verifyShop(outlet: Outlet): Promise<{ message: string }> {
    await simulateLatency(600);
    return { message: `${outlet.outletName} will be verified once the database is connected.` };
  },
};
