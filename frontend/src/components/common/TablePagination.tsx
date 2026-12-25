import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FilterSelect } from './FilterSelect';
import { formatNumber } from '@/utils/format';

interface TablePaginationProps {
  page: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const PAGE_SIZES = [10, 20, 50].map((size) => ({ value: String(size), label: `${size} / page` }));

export const TablePagination = ({ page, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }: TablePaginationProps) => {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" data-testid="table-pagination">
      <p className="tabular text-sm text-muted-foreground" data-testid="pagination-summary">
        Showing {formatNumber(start)}–{formatNumber(end)} of {formatNumber(totalItems)}
      </p>
      <div className="flex items-center gap-2">
        <FilterSelect
          value={String(pageSize)}
          onChange={(v) => onPageSizeChange(Number(v))}
          options={PAGE_SIZES}
          ariaLabel="Rows per page"
          className="w-32 sm:w-32"
          testId="pagination-page-size"
        />
        <Button variant="outline" size="icon" className="h-10 w-10 bg-white" disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page" data-testid="pagination-prev">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="tabular min-w-[84px] text-center text-sm font-medium" data-testid="pagination-current">
          Page {page} of {totalPages}
        </span>
        <Button variant="outline" size="icon" className="h-10 w-10 bg-white" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} aria-label="Next page" data-testid="pagination-next">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
