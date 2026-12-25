import { SectionCard } from '@/components/common/SectionCard';
import { IMPORT_COLUMNS } from '@/services/importService';

const STEPS = [
  'Use the first sheet of the workbook, with column headers in row 1.',
  'Keep one outlet per row. Outlet Code identifies each outlet.',
  'Enter owner phone numbers in UAE format, for example +971 50 123 4567.',
  'Save the file as .xlsx or .xls and upload it here.',
];

export const UploadInstructions = () => (
  <SectionCard title="Upload instructions" description="Prepare your file before uploading" testId="import-instructions">
    <ol className="space-y-2.5">
      {STEPS.map((step, index) => (
        <li key={step} className="flex gap-3 text-sm">
          <span className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            {index + 1}
          </span>
          <span className="text-muted-foreground">{step}</span>
        </li>
      ))}
    </ol>
    <p className="mt-5 text-xs font-medium text-muted-foreground">Expected columns</p>
    <div className="mt-2 flex flex-wrap gap-1.5" data-testid="import-expected-columns">
      {IMPORT_COLUMNS.map((column) => (
        <span key={column} className="rounded-md border bg-slate-50 px-2 py-1 text-xs font-medium text-foreground">
          {column}
        </span>
      ))}
    </div>
  </SectionCard>
);
