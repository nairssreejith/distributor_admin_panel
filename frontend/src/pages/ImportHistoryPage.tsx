import { useMemo, useState } from 'react';
import { FileSpreadsheet, FileUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ImportRecord } from '@/types';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/common/PageHeader';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { SearchInput } from '@/components/common/SearchInput';
import { StatCard } from '@/components/common/StatCard';
import { ImportHistoryCards, ImportHistoryTable } from '@/components/imports/ImportHistoryTable';
import { useAsync } from '@/hooks/useAsync';
import { importService } from '@/services/importService';

const sum = (items: ImportRecord[], key: 'totalRecords' | 'failed') => items.reduce((total, item) => total + item[key], 0);

const HistoryContent = ({ items }: { items: ImportRecord[] }) => {
  const [search, setSearch] = useState('');
  const filtered = useMemo(
    () => items.filter((item) => item.fileName.toLowerCase().includes(search.trim().toLowerCase())),
    [items, search],
  );

  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <StatCard label="Files imported" value={items.length} testId="history-stat-files" />
        <StatCard label="Records processed" value={sum(items, 'totalRecords')} testId="history-stat-records" />
        <StatCard label="Failed records" value={sum(items, 'failed')} dotClass="bg-red-600" testId="history-stat-failed" />
      </div>
      <SearchInput value={search} onChange={setSearch} placeholder="Search by file name" className="sm:max-w-sm" testId="history-search-input" />
      {filtered.length === 0 ? (
        <EmptyState icon={FileSpreadsheet} title="No matching files" description="Try another file name." testId="history-empty-search" />
      ) : (
        <>
          <ImportHistoryTable items={filtered} />
          <ImportHistoryCards items={filtered} />
        </>
      )}
    </>
  );
};

export default function ImportHistoryPage() {
  const { data, loading, error, reload } = useAsync(() => importService.getImportHistory());

  return (
    <div className="space-y-5" data-testid="import-history-page">
      <PageHeader
        title="Import history"
        description="Every Excel upload with its record results"
        actions={
          <Button asChild variant="outline" className="h-10 bg-white" data-testid="history-new-import-button">
            <Link to="/admin/import"><FileUp className="mr-2 h-4 w-4" /> New import</Link>
          </Button>
        }
      />
      {loading && <LoadingState rows={5} />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data && data.length === 0 && (
        <EmptyState icon={FileSpreadsheet} title="No imports yet" description="Your first Excel upload will appear here." testId="history-empty-state" />
      )}
      {data && data.length > 0 && <HistoryContent items={data} />}
    </div>
  );
}
