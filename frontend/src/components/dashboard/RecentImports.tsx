import { FileSpreadsheet } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ImportRecord } from '@/types';
import { SectionCard } from '@/components/common/SectionCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ImportStatusBadge } from '@/components/imports/ImportStatusBadge';
import { formatDateTime, formatNumber } from '@/utils/format';

export const RecentImports = ({ items }: { items: ImportRecord[] }) => (
  <SectionCard
    title="Recent Excel imports"
    description="Latest outlet master uploads"
    testId="recent-imports"
    actions={
      <Link to="/admin/import-history" className="text-sm font-medium text-primary hover:underline" data-testid="recent-imports-view-all">
        View all
      </Link>
    }
  >
    {items.length === 0 ? (
      <EmptyState icon={FileSpreadsheet} title="No imports yet" description="Uploaded Excel files will be listed here." />
    ) : (
      <ul className="-my-2 divide-y">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-4" data-testid={`recent-import-${item.id}`}>
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-green-50 text-green-700">
                <FileSpreadsheet className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.fileName}</p>
                <p className="tabular text-xs text-muted-foreground">{formatDateTime(item.importedAt)}</p>
              </div>
            </div>
            <div className="tabular flex items-center gap-4 pl-12 text-xs text-muted-foreground sm:pl-0">
              <span>{formatNumber(item.totalRecords)} rows</span>
              <span className="text-green-700">+{formatNumber(item.inserted)}</span>
              <span className="text-blue-700">~{formatNumber(item.updated)}</span>
              <span className="text-red-700">✕{formatNumber(item.failed)}</span>
              <ImportStatusBadge status={item.status} />
            </div>
          </li>
        ))}
      </ul>
    )}
  </SectionCard>
);
