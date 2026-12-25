import type { FilterOption, Outlet, OutletFilterOptions, OutletFilters, SortState, StatusSummary } from '@/types';
import { STATUS_ORDER } from './status';

export const DEFAULT_FILTERS: OutletFilters = {
  search: '',
  status: 'all',
  channel: 'all',
  route: 'all',
  salesman: 'all',
};

export const filterOutlets = (outlets: Outlet[], filters: OutletFilters): Outlet[] => {
  const term = filters.search.trim().toLowerCase();
  const digits = term.replace(/\D/g, '').replace(/^(00971|971|0)/, '');
  return outlets.filter((outlet) => {
    if (filters.status !== 'all' && outlet.status !== filters.status) return false;
    if (filters.channel !== 'all' && outlet.channelName !== filters.channel) return false;
    if (filters.route !== 'all' && outlet.routeName !== filters.route) return false;
    if (filters.salesman !== 'all' && outlet.salesmanName !== filters.salesman) return false;
    if (!term) return true;
    const haystack = [outlet.outletCode, outlet.outletName, outlet.ownerName, outlet.salesmanName, outlet.routeName]
      .join(' ')
      .toLowerCase();
    return haystack.includes(term) || (digits.length >= 3 && outlet.ownerPhone.includes(digits));
  });
};

export const sortOutlets = (outlets: Outlet[], sort: SortState): Outlet[] => {
  const factor = sort.direction === 'asc' ? 1 : -1;
  return [...outlets].sort((a, b) => {
    if (sort.key === 'status') return (STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)) * factor;
    return a[sort.key].localeCompare(b[sort.key], undefined, { numeric: true }) * factor;
  });
};

export const paginate = <T,>(items: T[], page: number, pageSize: number): T[] =>
  items.slice((page - 1) * pageSize, page * pageSize);

const uniqueOptions = (values: string[]): FilterOption[] =>
  Array.from(new Set(values))
    .sort((a, b) => a.localeCompare(b))
    .map((value) => ({ value, label: value }));

export const getFilterOptions = (outlets: Outlet[]): OutletFilterOptions => ({
  channels: uniqueOptions(outlets.map((o) => o.channelName)),
  routes: uniqueOptions(outlets.map((o) => o.routeName)),
  salesmen: uniqueOptions(outlets.map((o) => o.salesmanName)),
});

export const summarizeStatuses = (outlets: Outlet[]): StatusSummary => ({
  total: outlets.length,
  verified: outlets.filter((o) => o.status === 'verified').length,
  pending: outlets.filter((o) => o.status === 'pending').length,
  notSubmitted: outlets.filter((o) => o.status === 'not_submitted').length,
});

export const hasActiveFilters = (filters: OutletFilters, base: OutletFilters = DEFAULT_FILTERS): boolean =>
  (Object.keys(filters) as (keyof OutletFilters)[]).some((key) => filters[key] !== base[key]);
