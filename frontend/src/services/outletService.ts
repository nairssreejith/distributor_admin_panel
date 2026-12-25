import type { Outlet, OutletActivity } from '@/types';
import { buildMockOutlets } from './mock/outlets.mock';
import { simulateLatency } from './delay';

// Swap these implementations for Firebase queries later; the UI only depends on the signatures.
const outlets = buildMockOutlets();

export const outletService = {
  async getOutlets(): Promise<Outlet[]> {
    await simulateLatency();
    return outlets;
  },

  async getRecentActivity(limit = 6): Promise<OutletActivity[]> {
    await simulateLatency(300);
    return [...outlets]
      .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
      .slice(0, limit)
      .map((outlet) => ({
        id: `act-${outlet.id}`,
        outletCode: outlet.outletCode,
        outletName: outlet.outletName,
        action: outlet.status === 'verified' ? 'verified' : outlet.status === 'pending' ? 'submitted' : 'updated',
        actor: outlet.status === 'verified' ? outlet.verifiedBy ?? 'Admin User' : outlet.salesmanName,
        timestamp: outlet.lastUpdated,
      }));
  },
};
