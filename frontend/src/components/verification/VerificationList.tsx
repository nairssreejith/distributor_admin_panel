import { ChevronRight, Route, User } from 'lucide-react';
import type { Outlet } from '@/types';
import { ShopPhoto } from '@/components/common/ShopPhoto';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { formatDateTime, formatPhone } from '@/utils/format';
import { VerifyShopButton } from './VerifyShopButton';

interface VerificationListProps {
  outlets: Outlet[];
  onView: (outlet: Outlet) => void;
  onVerify: (outlet: Outlet) => void;
}

const VerificationRow = ({ outlet, onView, onVerify }: { outlet: Outlet } & Omit<VerificationListProps, 'outlets'>) => (
  <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4" data-testid={`verification-row-${outlet.outletCode}`}>
    <div className="flex min-w-0 flex-1 items-start gap-3">
      <ShopPhoto src={outlet.photoUrl} name={outlet.outletName} size="md" testId={`verification-photo-${outlet.outletCode}`} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-foreground">{outlet.outletName}</p>
          <StatusBadge status={outlet.status} />
        </div>
        <p className="tabular mt-0.5 text-xs text-muted-foreground">
          {outlet.outletCode} · {outlet.ownerName} · {formatPhone(outlet.ownerPhone)}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Route className="h-3.5 w-3.5" />{outlet.routeName}</span>
          <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" />{outlet.salesmanName}</span>
          <span className="tabular">
            {outlet.status === 'verified' ? `Verified ${formatDateTime(outlet.verifiedAt)}` : `Submitted ${formatDateTime(outlet.submittedAt)}`}
          </span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 sm:shrink-0">
      <Button variant="outline" size="sm" className="h-9 flex-1 sm:flex-none" onClick={() => onView(outlet)} data-testid={`verification-view-${outlet.outletCode}`}>
        Details <ChevronRight className="ml-1 h-4 w-4" />
      </Button>
      <VerifyShopButton outlet={outlet} onVerify={onVerify} className="flex-1 sm:flex-none" />
    </div>
  </li>
);

export const VerificationList = ({ outlets, onView, onVerify }: VerificationListProps) => (
  <ul className="divide-y rounded-lg border bg-card" data-testid="verification-list">
    {outlets.map((outlet) => (
      <VerificationRow key={outlet.id} outlet={outlet} onView={onView} onVerify={onVerify} />
    ))}
  </ul>
);
