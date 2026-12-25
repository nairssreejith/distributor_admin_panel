import { RotateCcw } from 'lucide-react';
import type { OutletFilterOptions, OutletFilters, SortState } from '@/types';
import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/common/SearchInput';
import { FilterSelect } from '@/components/common/FilterSelect';

interface ShopFiltersProps {
  filters: OutletFilters;
  options: OutletFilterOptions;
  onChange: <K extends keyof OutletFilters>(key: K, value: OutletFilters[K]) => void;
  onReset: () => void;
  isFiltered: boolean;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  showStatus?: boolean;
  showChannel?: boolean;
}

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending verification' },
  { value: 'verified', label: 'Verified' },
  { value: 'not_submitted', label: 'Not submitted' },
];

const SORT_OPTIONS = [
  { value: 'lastUpdated:desc', label: 'Recently updated' },
  { value: 'outletName:asc', label: 'Name A–Z' },
  { value: 'outletName:desc', label: 'Name Z–A' },
  { value: 'outletCode:asc', label: 'Outlet code' },
  { value: 'status:asc', label: 'Status' },
];

export const ShopFilters = ({ filters, options, onChange, onReset, isFiltered, sort, onSortChange, showStatus = true, showChannel = true }: ShopFiltersProps) => (
  <div className="flex flex-col gap-2 rounded-lg border bg-card p-3 sm:p-4" data-testid="shop-filters">
    <div className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center">
      <SearchInput
        value={filters.search}
        onChange={(v) => onChange('search', v)}
        placeholder="Search outlet, owner or phone"
        className="w-full lg:max-w-xs lg:flex-1"
        testId="shop-search-input"
      />
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {showStatus && (
          <FilterSelect value={filters.status} onChange={(v) => onChange('status', v as OutletFilters['status'])} options={STATUS_OPTIONS} allLabel="All statuses" ariaLabel="Filter by status" testId="filter-status" />
        )}
        {showChannel && (
          <FilterSelect value={filters.channel} onChange={(v) => onChange('channel', v)} options={options.channels} allLabel="All channels" ariaLabel="Filter by channel" testId="filter-channel" />
        )}
        <FilterSelect value={filters.route} onChange={(v) => onChange('route', v)} options={options.routes} allLabel="All routes" ariaLabel="Filter by route" testId="filter-route" />
        <FilterSelect value={filters.salesman} onChange={(v) => onChange('salesman', v)} options={options.salesmen} allLabel="All salesmen" ariaLabel="Filter by salesman" testId="filter-salesman" />
        {sort && onSortChange && (
          <FilterSelect
            value={`${sort.key}:${sort.direction}`}
            onChange={(v) => {
              const [key, direction] = v.split(':') as [SortState['key'], SortState['direction']];
              onSortChange({ key, direction });
            }}
            options={SORT_OPTIONS}
            ariaLabel="Sort outlets"
            className="lg:hidden"
            testId="shop-sort-select"
          />
        )}
      </div>
      {isFiltered && (
        <Button variant="ghost" className="h-10 self-start text-muted-foreground lg:self-auto" onClick={onReset} data-testid="filters-reset-button">
          <RotateCcw className="mr-2 h-4 w-4" /> Reset filters
        </Button>
      )}
    </div>
  </div>
);
