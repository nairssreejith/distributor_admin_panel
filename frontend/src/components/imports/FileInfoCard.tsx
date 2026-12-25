import { FileSpreadsheet, RefreshCw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDateTime, formatFileSize } from '@/utils/format';

interface FileInfoCardProps {
  file: File;
  onRemove: () => void;
  onReplace: () => void;
}

const describeType = (name: string): string =>
  name.toLowerCase().endsWith('.xls') ? 'Excel 97–2003 workbook (.xls)' : 'Excel workbook (.xlsx)';

export const FileInfoCard = ({ file, onRemove, onReplace }: FileInfoCardProps) => (
  <div className="rounded-lg border bg-card p-4" data-testid="import-file-info">
    <div className="flex items-start gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-green-50 text-green-700">
        <FileSpreadsheet className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-all text-sm font-semibold" data-testid="import-file-name">{file.name}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">Ready for processing</p>
      </div>
      <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={onRemove} aria-label="Remove file" data-testid="import-file-remove">
        <X className="h-4 w-4" />
      </Button>
    </div>
    <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
      <div>
        <dt className="text-xs text-muted-foreground">File size</dt>
        <dd className="tabular font-medium" data-testid="import-file-size">{formatFileSize(file.size)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Type</dt>
        <dd className="font-medium">{describeType(file.name)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Last modified</dt>
        <dd className="tabular font-medium">{formatDateTime(new Date(file.lastModified).toISOString())}</dd>
      </div>
    </dl>
    <Button variant="outline" size="sm" className="mt-4 h-9" onClick={onReplace} data-testid="import-file-replace">
      <RefreshCw className="mr-2 h-3.5 w-3.5" /> Choose another file
    </Button>
  </div>
);
