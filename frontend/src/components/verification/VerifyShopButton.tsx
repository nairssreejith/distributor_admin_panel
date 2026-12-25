import { CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import type { Outlet } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface VerifyShopButtonProps {
  outlet: Outlet;
  onVerify: (outlet: Outlet) => void;
  compact?: boolean;
  className?: string;
}

export const VerifyShopButton = ({ outlet, onVerify, compact, className }: VerifyShopButtonProps) => {
  const testId = `verify-button-${outlet.outletCode}`;
  if (outlet.status === 'verified') {
    return (
      <Button variant="ghost" size="sm" disabled className={cn('h-9 text-green-700 disabled:opacity-100', className)} data-testid={testId}>
        <CheckCircle2 className="mr-1.5 h-4 w-4" /> Verified
      </Button>
    );
  }
  if (outlet.status === 'not_submitted') {
    return (
      <Button variant="ghost" size="sm" disabled className={cn('h-9', className)} data-testid={testId} title="Waiting for field submission">
        <Clock className="mr-1.5 h-4 w-4" /> {compact ? 'Awaiting' : 'Awaiting submission'}
      </Button>
    );
  }
  return (
    <Button size="sm" className={cn('h-9', className)} onClick={() => onVerify(outlet)} data-testid={testId}>
      <ShieldCheck className="mr-1.5 h-4 w-4" /> Verify
    </Button>
  );
};
