import type { ImportRecord } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDateTime, formatNumber } from '@/utils/format';
import { ImportStatusBadge } from './ImportStatusBadge';

const COUNT_COLUMNS: { key: keyof Pick<ImportRecord, 'totalRecords' | 'inserted' | 'updated' | 'skipped' | 'failed'>; label: string; className?: string }[] = [
  { key: 'totalRecords', label: 'Total' },
  { key: 'inserted', label: 'Inserted', className: 'text-green-700' },
  { key: 'updated', label: 'Updated', className: 'text-blue-700' },
  { key: 'skipped', label: 'Skipped', className: 'text-amber-700' },
  { key: 'failed', label: 'Failed', className: 'text-red-700' },
];

export const ImportHistoryTable = ({ items }: { items: ImportRecord[] }) => (
  <div className="hidden overflow-hidden rounded-lg border bg-card md:block" data-testid="import-history-table">
    <Table>
      <TableHeader className="bg-slate-50">
        <TableRow>
          <TableHead>File name</TableHead>
          <TableHead>Import date</TableHead>
          {COUNT_COLUMNS.map((col) => (
            <TableHead key={col.key} className="text-right">{col.label}</TableHead>
          ))}
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id} data-testid={`import-history-row-${item.id}`}>
            <TableCell className="font-medium">
              {item.fileName}
              <span className="block text-xs font-normal text-muted-foreground">by {item.importedBy}</span>
            </TableCell>
            <TableCell className="tabular whitespace-nowrap">{formatDateTime(item.importedAt)}</TableCell>
            {COUNT_COLUMNS.map((col) => (
              <TableCell key={col.key} className={`tabular text-right ${col.className ?? 'font-medium'}`}>
                {formatNumber(item[col.key])}
              </TableCell>
            ))}
            <TableCell><ImportStatusBadge status={item.status} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

export const ImportHistoryCards = ({ items }: { items: ImportRecord[] }) => (
  <div className="space-y-3 md:hidden" data-testid="import-history-cards">
    {items.map((item) => (
      <div key={item.id} className="rounded-lg border bg-card p-4" data-testid={`import-history-card-${item.id}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="break-all text-sm font-semibold">{item.fileName}</p>
            <p className="tabular mt-0.5 text-xs text-muted-foreground">{formatDateTime(item.importedAt)}</p>
          </div>
          <ImportStatusBadge status={item.status} />
        </div>
        <dl className="mt-3 grid grid-cols-5 gap-2 border-t pt-3 text-center">
          {COUNT_COLUMNS.map((col) => (
            <div key={col.key}>
              <dt className="text-[11px] text-muted-foreground">{col.label}</dt>
              <dd className={`tabular text-sm font-semibold ${col.className ?? ''}`}>{formatNumber(item[col.key])}</dd>
            </div>
          ))}
        </dl>
      </div>
    ))}
  </div>
);
