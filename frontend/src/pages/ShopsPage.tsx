import { useMemo } from 'react';
import { SearchX } from 'lucide-react';
import type { Outlet } from '@/types';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/common/PageHeader';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { TablePagination } from '@/components/common/TablePagination';
import { ShopFilters } from '@/components/shops/ShopFilters';
import { ShopTable } from '@/components/shops/ShopTable';
import { ShopCardList } from '@/components/shops/ShopCardList';
import { ShopActionOverlays } from '@/components/shops/ShopActionOverlays';
import { useAsync } from '@/hooks/useAsync';
import { useOutletTable } from '@/hooks/useOutletTable';
import { useShopActions } from '@/hooks/useShopActions';
import { outletService } from '@/services/outletService';
import { getFilterOptions } from '@/utils/outletFilters';
import { formatNumber } from '@/utils/format';

const ShopDirectory = ({ outlets }: { outlets: Outlet[] }) => {
  const table = useOutletTable(outlets);
  const actions = useShopActions();
  const options = useMemo(() => getFilterOptions(outlets), [outlets]);

  return (
    <>
      <ShopFilters
        filters={table.filters}
        options={options}
        onChange={table.updateFilter}
        onReset={table.resetFilters}
        isFiltered={table.isFiltered}
        sort={table.sort}
        onSortChange={table.setSort}
      />
      {table.results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No outlets match these filters"
          description="Try a different search term or clear the filters."
          testId="shops-empty-state"
          action={<Button variant="outline" onClick={table.resetFilters} data-testid="shops-empty-reset">Reset filters</Button>}
        />
      ) : (
        <>
          <ShopTable outlets={table.pageItems} sort={table.sort} onSort={table.toggleSort} onView={actions.openDetails} onVerify={actions.openVerify} />
          <ShopCardList outlets={table.pageItems} onView={actions.openDetails} onVerify={actions.openVerify} />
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

export default function ShopsPage() {
  const { data, loading, error, reload } = useAsync(() => outletService.getOutlets());

  return (
    <div className="space-y-5" data-testid="shops-page">
      <PageHeader
        title="Shop directory"
        description={data ? `${formatNumber(data.length)} outlets across all routes` : 'All outlets across your routes'}
      />
      {loading && <LoadingState rows={8} />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data && data.length === 0 && (
        <EmptyState title="No outlets yet" description="Import an Excel file to add your outlets." testId="shops-no-data" />
      )}
      {data && data.length > 0 && <ShopDirectory outlets={data} />}
    </div>
  );
}
