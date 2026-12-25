import { Eye } from 'lucide-react';
import { SectionCard } from '@/components/common/SectionCard';
import { Skeleton } from '@/components/ui/skeleton';
import { IMPORT_COLUMNS } from '@/services/importService';

export const PreviewPlaceholder = ({ hasFile }: { hasFile: boolean }) => (
  <SectionCard
    title="Data preview"
    description={hasFile ? 'Row preview will appear here once Excel processing is enabled' : 'Select a file to preview its rows'}
    testId="import-preview"
  >
    <div className="relative overflow-hidden rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead className="bg-slate-50 text-muted-foreground">
            <tr>
              {IMPORT_COLUMNS.map((column) => (
                <th key={column} className="whitespace-nowrap px-3 py-2.5 font-medium">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {Array.from({ length: 4 }).map((_, row) => (
              <tr key={row}>
                {IMPORT_COLUMNS.map((column) => (
                  <td key={column} className="px-3 py-3">
                    <Skeleton className="h-3 w-20 animate-none" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-white/70">
        <span className="flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm" data-testid="import-preview-message">
          <Eye className="h-3.5 w-3.5" /> Preview not available yet
        </span>
      </div>
    </div>
  </SectionCard>
);
