import type { Outlet } from '@/types';
import { VerifyShopDialog } from '@/components/verification/VerifyShopDialog';
import { ShopDetailsSheet } from './ShopDetailsSheet';

interface ShopActionOverlaysProps {
  detailsOutlet: Outlet | null;
  verifyOutlet: Outlet | null;
  closeDetails: () => void;
  closeVerify: () => void;
  openVerify: (outlet: Outlet) => void;
}

export const ShopActionOverlays = ({ detailsOutlet, verifyOutlet, closeDetails, closeVerify, openVerify }: ShopActionOverlaysProps) => (
  <>
    <ShopDetailsSheet
      outlet={detailsOutlet}
      onClose={closeDetails}
      onVerify={(outlet) => {
        closeDetails();
        openVerify(outlet);
      }}
    />
    <VerifyShopDialog outlet={verifyOutlet} onClose={closeVerify} />
  </>
);
