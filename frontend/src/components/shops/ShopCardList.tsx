import { Phone, Route, User } from 'lucide-react';
import type { Outlet } from '@/types';
import { Button } from '@/components/ui/button';
import { ShopPhoto } from '@/components/common/ShopPhoto';
import { StatusBadge } from '@/components/common/StatusBadge';
import { VerifyShopButton } from '@/components/verification/VerifyShopButton';
import { formatPhone, toTelHref } from '@/utils/format';

interface ShopCardListProps {
  outlets: Outlet[];
  onView: (outlet: Outlet) => void;
  onVerify: (outlet: Outlet) => void;
}

const ShopCard = ({ outlet, onView, onVerify }: { outlet: Outlet } & Omit<ShopCardListProps, 'outlets'>) => (
  <article className="flex flex-col rounded-lg border bg-card p-4" data-testid={`shop-card-${outlet.outletCode}`}>
    <div className="flex items-start gap-3">
      <ShopPhoto src={outlet.photoUrl} name={outlet.outletName} size="md" testId={`shop-card-photo-${outlet.outletCode}`} />
      <div className="min-w-0 flex-1">
        <p className="tabular text-xs font-medium text-muted-foreground">{outlet.outletCode}</p>
        <p className="text-sm font-semibold leading-snug text-foreground">{outlet.outletName}</p>
        <div className="mt-1.5"><StatusBadge status={outlet.status} /></div>
      </div>
    </div>
    <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t pt-3 text-xs">
      <div className="col-span-2 sm:col-span-1">
        <dt className="text-muted-foreground">Channel</dt>
        <dd className="font-medium">{outlet.channelName} · {outlet.subChannelName}</dd>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <dt className="text-muted-foreground">Hierarchy</dt>
        <dd className="font-medium">{outlet.customerHierarchy}</dd>
      </div>
      <div className="flex items-center gap-1.5"><Route className="h-3.5 w-3.5 text-muted-foreground" /><span className="font-medium">{outlet.routeName}</span></div>
      <div className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-muted-foreground" /><span className="font-medium">{outlet.salesmanName}</span></div>
    </dl>
    <div className="mt-3 flex items-center justify-between gap-2 rounded-md bg-slate-50 px-3 py-2">
      <div className="min-w-0">
        <p className="truncate text-xs font-medium">{outlet.ownerName}</p>
        <p className="tabular text-xs text-muted-foreground">{formatPhone(outlet.ownerPhone)}</p>
      </div>
      <a
        href={toTelHref(outlet.ownerPhone)}
        aria-label={`Call ${outlet.ownerName}`}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white text-primary"
        data-testid={`shop-card-call-${outlet.outletCode}`}
      >
        <Phone className="h-4 w-4" />
      </a>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <Button variant="outline" className="h-10" onClick={() => onView(outlet)} data-testid={`shop-card-view-${outlet.outletCode}`}>
        View details
      </Button>
      <VerifyShopButton outlet={outlet} onVerify={onVerify} className="h-10 w-full" />
    </div>
  </article>
);

export const ShopCardList = ({ outlets, onView, onVerify }: ShopCardListProps) => (
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden" data-testid="shop-card-list">
    {outlets.map((outlet) => (
      <ShopCard key={outlet.id} outlet={outlet} onView={onView} onVerify={onVerify} />
    ))}
  </div>
);
