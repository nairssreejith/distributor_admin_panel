import { useState } from 'react';
import type { Outlet } from '@/types';

export function useShopActions() {
  const [detailsOutlet, setDetailsOutlet] = useState<Outlet | null>(null);
  const [verifyOutlet, setVerifyOutlet] = useState<Outlet | null>(null);

  return {
    detailsOutlet,
    verifyOutlet,
    openDetails: (outlet: Outlet) => setDetailsOutlet(outlet),
    closeDetails: () => setDetailsOutlet(null),
    openVerify: (outlet: Outlet) => setVerifyOutlet(outlet),
    closeVerify: () => setVerifyOutlet(null),
  };
}
