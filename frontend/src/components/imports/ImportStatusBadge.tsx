import type { ImportStatus } from '@/types';
import { IMPORT_STATUS_META } from '@/utils/status';
import { cn } from '@/lib/utils';

export const ImportStatusBadge = ({ status }: { status: ImportStatus }) => (
  <span className={cn('inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium', IMPORT_STATUS_META[status].badgeClass)}>
    {IMPORT_STATUS_META[status].label}
  </span>
);
