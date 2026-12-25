import { useRef, useState } from 'react';
import { Loader2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/common/PageHeader';
import { FileDropzone } from '@/components/imports/FileDropzone';
import { FileInfoCard } from '@/components/imports/FileInfoCard';
import { UploadInstructions } from '@/components/imports/UploadInstructions';
import { PreviewPlaceholder } from '@/components/imports/PreviewPlaceholder';
import { ACCEPT_ATTRIBUTE, importService } from '@/services/importService';

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selected: File) => {
    const result = importService.validateFile(selected);
    setError(result.error);
    setFile(result.valid ? selected : null);
  };

  const handleImport = async () => {
    setSubmitting(true);
    const result = await importService.startImport();
    setSubmitting(false);
    toast.info('Import placeholder', { description: result.message });
  };

  return (
    <div className="space-y-6" data-testid="import-page">
      <PageHeader
        title="Excel import"
        description="Upload an outlet master file to add or update outlets"
        actions={
          <Button className="h-10" disabled={!file || submitting} onClick={handleImport} data-testid="import-start-button">
            {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            Start import
          </Button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          {file ? (
            <FileInfoCard file={file} onRemove={() => setFile(null)} onReplace={() => replaceInputRef.current?.click()} />
          ) : (
            <FileDropzone onFileSelected={handleFile} error={error} />
          )}
          {file && error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <input
            ref={replaceInputRef}
            type="file"
            accept={ACCEPT_ATTRIBUTE}
            className="hidden"
            data-testid="import-replace-input"
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) handleFile(selected);
              e.target.value = '';
            }}
          />
        </div>
        <div className="lg:col-span-2">
          <UploadInstructions />
        </div>
      </div>
      <PreviewPlaceholder hasFile={file !== null} />
    </div>
  );
}
