import { Phone } from 'lucide-react';
import type { Outlet } from '@/types';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ShopPhoto } from '@/components/common/ShopPhoto';
import { StatusBadge } from '@/components/common/StatusBadge';
import { VerifyShopButton } from '@/components/verification/VerifyShopButton';
import { formatDateTime, formatPhone, toTelHref } from '@/utils/format';

interface ShopDetailsSheetProps {
  outlet: Outlet | null;
  onClose: () => void;
  onVerify: (outlet: Outlet) => void;
}

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
    <dt className="text-xs text-muted-foreground sm:text-sm">{label}</dt>
    <dd className="text-sm font-medium sm:text-right">{value}</dd>
  </div>
);

export const ShopDetailsSheet = ({ outlet, onClose, onVerify }: ShopDetailsSheetProps) => (
  <Sheet open={outlet !== null} onOpenChange={(open: boolean) => !open && onClose()}>
    <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md" data-testid="shop-details-sheet">
      {outlet && (
        <>
          <SheetHeader className="safe-top border-b px-5 py-4 pr-12 text-left">
            <SheetTitle className="text-base leading-snug" data-testid="shop-details-name">{outlet.outletName}</SheetTitle>
            <SheetDescription className="tabular">{outlet.outletCode}</SheetDescription>
          </SheetHeader>
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            <ShopPhoto src={outlet.photoUrl} name={outlet.outletName} size="lg" testId="shop-details-photo" />
            <div className="flex items-center justify-between">
              <StatusBadge status={outlet.status} testId="shop-details-status" />
              <span className="tabular text-xs text-muted-foreground">Updated {formatDateTime(outlet.lastUpdated)}</span>
            </div>
            <section>
              <h3 className="text-sm font-semibold">Outlet</h3>
              <dl className="mt-1 divide-y">
                <DetailRow label="Customer hierarchy" value={outlet.customerHierarchy} />
                <DetailRow label="Channel" value={outlet.channelName} />
                <DetailRow label="Sub channel" value={outlet.subChannelName} />
                <DetailRow label="Emirate" value={outlet.emirate} />
              </dl>
            </section>
            <section>
              <h3 className="text-sm font-semibold">Sales coverage</h3>
              <dl className="mt-1 divide-y">
                <DetailRow label="Route" value={outlet.routeName} />
                <DetailRow label="Salesman" value={outlet.salesmanName} />
              </dl>
            </section>
            <section>
              <h3 className="text-sm font-semibold">Owner</h3>
              <dl className="mt-1 divide-y">
                <DetailRow label="Name" value={outlet.ownerName} />
                <DetailRow label="Phone" value={formatPhone(outlet.ownerPhone)} />
              </dl>
            </section>
            <section>
              <h3 className="text-sm font-semibold">Verification</h3>
              <dl className="mt-1 divide-y">
                <DetailRow label="Submitted" value={formatDateTime(outlet.submittedAt)} />
                <DetailRow label="Verified" value={formatDateTime(outlet.verifiedAt)} />
                <DetailRow label="Verified by" value={outlet.verifiedBy ?? '—'} />
              </dl>
            </section>
          </div>
          <div className="safe-bottom grid grid-cols-2 gap-2 border-t bg-white px-5 py-4">
            <Button variant="outline" className="h-10" asChild>
              <a href={toTelHref(outlet.ownerPhone)} data-testid="shop-details-call">
                <Phone className="mr-2 h-4 w-4" /> Call owner
              </a>
            </Button>
            <VerifyShopButton outlet={outlet} onVerify={onVerify} className="h-10 w-full" />
          </div>
        </>
      )}
    </SheetContent>
  </Sheet>
);
