import { useMemo } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { Outlet } from '@/types';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/common/PageHeader';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { TablePagination } from '@/components/common/TablePagination';
import { ShopFilters } from '@/components/shops/ShopFilters';
import { ShopActionOverlays } from '@/components/shops/ShopActionOverlays';
import { VerificationCounts } from '@/components/verification/VerificationCounts';
import { VerificationList } from '@/components/verification/VerificationList';
import { useAsync } from '@/hooks/useAsync';
import { useOutletTable } from '@/hooks/useOutletTable';
import { useShopActions } from '@/hooks/useShopActions';
import { outletService } from '@/services/outletService';
import { getFilterOptions, summarizeStatuses } from '@/utils/outletFilters';

const INITIAL_FILTERS = { status: 'pending' as const };

const VerificationQueue = ({ outlets }: { outlets: Outlet[] }) => {
  const table = useOutletTable(outlets, { initialFilters: INITIAL_FILTERS });
  const actions = useShopActions();
  const options = useMemo(() => getFilterOptions(outlets), [outlets]);
  const summary = useMemo(() => summarizeStatuses(outlets), [outlets]);

  return (
    <>
      <VerificationCounts summary={summary} active={table.filters.status} onSelect={(status) => table.updateFilter('status', status)} />
      <ShopFilters
        filters={table.filters}
        options={options}
        onChange={table.updateFilter}
        onReset={table.resetFilters}
        isFiltered={table.isFiltered}
        showChannel={false}
        showStatus={false}
      />
      {table.results.length === 0 ? (
        <EmptyState
          icon={ShieldCheck}
          title="Nothing in this queue"
          description="No outlets match the selected status and filters."
          testId="verification-empty-state"
          action={<Button variant="outline" onClick={table.resetFilters} data-testid="verification-empty-reset">Reset filters</Button>}
        />
      ) : (
        <>
          <VerificationList outlets={table.pageItems} onView={actions.openDetails} onVerify={actions.openVerify} />
          <TablePagination
            page={table.page}
            totalPages={table.totalPages}
            pageSize={table.pageSize}
            totalItems={table.results.length}
            onPageChange={table.setPage}
            onPageSizeChange={table.setPageSize}
          />
        </>
      )}
      <ShopActionOverlays {...actions} />
    </>
  );
};

export default function VerificationPage() {
  const { data, loading, error, reload } = useAsync(() => outletService.getOutlets());

  return (
    <div className="space-y-5" data-testid="verification-page">
      <PageHeader title="Verification" description="Review submitted shops and verify each one in a single action" />
      {loading && <LoadingState rows={6} />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data && <VerificationQueue outlets={data} />}
    </div>
  );
}
