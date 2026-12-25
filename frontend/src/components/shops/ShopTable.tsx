import { ArrowDown, ArrowUp, ArrowUpDown, Eye } from 'lucide-react';
import type { Outlet, OutletSortKey, SortState } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ShopPhoto } from '@/components/common/ShopPhoto';
import { StatusBadge } from '@/components/common/StatusBadge';
import { VerifyShopButton } from '@/components/verification/VerifyShopButton';
import { formatPhone, toTelHref } from '@/utils/format';

interface ShopTableProps {
  outlets: Outlet[];
  sort: SortState;
  onSort: (key: OutletSortKey) => void;
  onView: (outlet: Outlet) => void;
  onVerify: (outlet: Outlet) => void;
}

const SortableHead = ({ label, sortKey, sort, onSort }: { label: string; sortKey: OutletSortKey; sort: SortState; onSort: (key: OutletSortKey) => void }) => {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.direction === 'asc' ? ArrowUp : ArrowDown;
  return (
    <TableHead aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button type="button" onClick={() => onSort(sortKey)} className="inline-flex items-center gap-1 whitespace-nowrap font-medium hover:text-foreground" data-testid={`sort-${sortKey}`}>
        {label}
        <Icon className={`h-3.5 w-3.5 ${active ? 'text-primary' : 'opacity-50'}`} />
      </button>
    </TableHead>
  );
};

export const ShopTable = ({ outlets, sort, onSort, onView, onVerify }: ShopTableProps) => (
  <div className="hidden overflow-hidden rounded-lg border bg-card lg:block" data-testid="shop-table">
    <Table className="min-w-[1500px]">
      <TableHeader className="bg-slate-50">
        <TableRow>
          <SortableHead label="Outlet code" sortKey="outletCode" sort={sort} onSort={onSort} />
          <SortableHead label="Outlet name" sortKey="outletName" sort={sort} onSort={onSort} />
          <TableHead>Customer hierarchy</TableHead>
          <TableHead>Channel</TableHead>
          <TableHead>Sub channel</TableHead>
          <SortableHead label="Salesman" sortKey="salesmanName" sort={sort} onSort={onSort} />
          <SortableHead label="Route" sortKey="routeName" sort={sort} onSort={onSort} />
          <TableHead>Owner</TableHead>
          <TableHead className="whitespace-nowrap">Owner phone</TableHead>
          <TableHead>Photo</TableHead>
          <SortableHead label="Status" sortKey="status" sort={sort} onSort={onSort} />
          <TableHead className="sticky right-0 bg-slate-50 text-right shadow-[-1px_0_0_hsl(var(--border))]">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {outlets.map((outlet) => (
          <TableRow key={outlet.id} data-testid={`shop-row-${outlet.outletCode}`}>
            <TableCell className="tabular whitespace-nowrap font-medium">{outlet.outletCode}</TableCell>
            <TableCell className="min-w-[200px] font-medium">{outlet.outletName}</TableCell>
            <TableCell className="min-w-[180px] text-muted-foreground">{outlet.customerHierarchy}</TableCell>
            <TableCell className="whitespace-nowrap">{outlet.channelName}</TableCell>
            <TableCell className="whitespace-nowrap">{outlet.subChannelName}</TableCell>
            <TableCell className="whitespace-nowrap">{outlet.salesmanName}</TableCell>
            <TableCell className="whitespace-nowrap">
              <span className="rounded-md border bg-slate-50 px-2 py-0.5 text-xs font-medium">{outlet.routeName}</span>
            </TableCell>
            <TableCell className="min-w-[150px]">{outlet.ownerName}</TableCell>
            <TableCell className="tabular whitespace-nowrap">
              <a href={toTelHref(outlet.ownerPhone)} className="hover:text-primary hover:underline">{formatPhone(outlet.ownerPhone)}</a>
            </TableCell>
            <TableCell><ShopPhoto src={outlet.photoUrl} name={outlet.outletName} testId={`shop-photo-${outlet.outletCode}`} /></TableCell>
            <TableCell><StatusBadge status={outlet.status} testId={`shop-status-${outlet.outletCode}`} /></TableCell>
            <TableCell className="sticky right-0 bg-white shadow-[-1px_0_0_hsl(var(--border))]">
              <div className="flex items-center justify-end gap-1">
                <Button variant="ghost" size="sm" className="h-9" onClick={() => onView(outlet)} data-testid={`shop-view-${outlet.outletCode}`}>
                  <Eye className="mr-1.5 h-4 w-4" /> View
                </Button>
                <VerifyShopButton outlet={outlet} onVerify={onVerify} compact />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
