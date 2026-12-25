import { APP_CONFIG } from '@/utils/appConfig';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export const BrandMark = ({ className, inverted }: BrandMarkProps) => (
  <div
    aria-hidden="true"
    className={cn(
      'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold tracking-tight',
      inverted ? 'bg-white text-primary' : 'bg-primary text-primary-foreground',
      className,
    )}
  >
    {APP_CONFIG.agencyName.slice(0, 3).toUpperCase()}
  </div>
);
