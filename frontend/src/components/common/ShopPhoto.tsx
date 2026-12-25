import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type PhotoSize = 'sm' | 'md' | 'lg';

interface ShopPhotoProps {
  src: string | null;
  name: string;
  size?: PhotoSize;
  testId?: string;
}

const SIZE_CLASS: Record<PhotoSize, string> = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-52 w-full',
};

export const ShopPhoto = ({ src, name, size = 'sm', testId }: ShopPhotoProps) => {
  const [open, setOpen] = useState(false);

  if (!src) {
    return (
      <div
        data-testid={testId}
        title="No photo submitted"
        className={cn(SIZE_CLASS[size], 'flex shrink-0 flex-col items-center justify-center gap-1 rounded-md border border-dashed bg-muted text-muted-foreground')}
      >
        <ImageOff className="h-4 w-4" />
        {size === 'lg' && <span className="text-xs">No photo submitted</span>}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-testid={testId}
        aria-label={`View photo of ${name}`}
        className={cn(SIZE_CLASS[size], 'shrink-0 overflow-hidden rounded-md border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
      >
        <img src={src} alt={name} loading="lazy" className="h-full w-full object-cover" />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl gap-3 p-3 sm:rounded-xl" data-testid="shop-photo-dialog">
          <DialogTitle className="pr-8 text-base">{name}</DialogTitle>
          <DialogDescription className="sr-only">Shop photograph</DialogDescription>
          <img src={src} alt={name} className="max-h-[75vh] w-full rounded-lg bg-muted object-contain" />
        </DialogContent>
      </Dialog>
    </>
  );
};
