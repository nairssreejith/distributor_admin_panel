import { useRef, useState, type DragEvent, type KeyboardEvent } from 'react';
import { UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ACCEPT_ATTRIBUTE } from '@/services/importService';
import { APP_CONFIG } from '@/utils/appConfig';
import { cn } from '@/lib/utils';

interface FileDropzoneProps {
  onFileSelected: (file: File) => void;
  error: string | null;
}

export const FileDropzone = ({ onFileSelected, error }: FileDropzoneProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const openPicker = () => inputRef.current?.click();

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) onFileSelected(file);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPicker();
    }
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        aria-label="Upload Excel file"
        data-testid="import-dropzone"
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed bg-white px-6 py-10 text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-14',
          dragging ? 'border-primary bg-accent' : 'border-slate-300 hover:border-primary/60 hover:bg-slate-50',
          error && 'border-red-300',
        )}
      >
        <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
          <UploadCloud className="h-6 w-6" />
        </span>
        <p className="text-sm font-semibold text-foreground">
          <span className="hidden sm:inline">Drag and drop your Excel file here</span>
          <span className="sm:hidden">Select your Excel file</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">.xlsx or .xls, up to {APP_CONFIG.maxImportFileSizeMb} MB</p>
        <Button
          type="button"
          variant="outline"
          className="mt-4 h-10"
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation();
            openPicker();
          }}
          data-testid="import-browse-button"
        >
          Browse file
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT_ATTRIBUTE}
          className="hidden"
          data-testid="import-file-input"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFileSelected(file);
            e.target.value = '';
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700" data-testid="import-file-error">
          {error}
        </p>
      )}
    </div>
  );
};
