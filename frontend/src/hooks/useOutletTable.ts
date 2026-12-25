import { useMemo, useState } from 'react';
import type { Outlet, OutletFilters, OutletSortKey, SortState } from '@/types';
import { DEFAULT_FILTERS, filterOutlets, hasActiveFilters, paginate, sortOutlets } from '@/utils/outletFilters';

interface Options {
  initialFilters?: Partial<OutletFilters>;
  initialSort?: SortState;
  initialPageSize?: number;
}

export function useOutletTable(outlets: Outlet[], options: Options = {}) {
  const [baseFilters] = useState<OutletFilters>(() => ({ ...DEFAULT_FILTERS, ...options.initialFilters }));
  const [filters, setFilters] = useState<OutletFilters>(baseFilters);
  const [sort, setSort] = useState<SortState>(options.initialSort ?? { key: 'lastUpdated', direction: 'desc' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(options.initialPageSize ?? 10);

  const results = useMemo(() => sortOutlets(filterOutlets(outlets, filters), sort), [outlets, filters, sort]);
  const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = paginate(results, currentPage, pageSize);

  const updateFilter = <K extends keyof OutletFilters>(key: K, value: OutletFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const toggleSort = (key: OutletSortKey) => {
    setSort((prev) =>
      prev.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' },
    );
  };

  const setPageSize = (size: number) => {
    setPageSizeState(size);
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(baseFilters);
    setPage(1);
  };

  return {
    filters,
    sort,
    setSort,
    page: currentPage,
    pageSize,
    totalPages,
    results,
    pageItems,
    updateFilter,
    toggleSort,
    setPage,
    setPageSize,
    resetFilters,
    isFiltered: hasActiveFilters(filters, baseFilters),
  };
}
