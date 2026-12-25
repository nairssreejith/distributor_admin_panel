import { useState } from 'react';
import { Check, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import type { Outlet } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { verificationService } from '@/services/verificationService';

interface VerifyShopDialogProps {
  outlet: Outlet | null;
  onClose: () => void;
}

const CHECKLIST = ['Outlet details and hierarchy', 'Owner name and phone number', 'Shop photograph', 'Route and salesman assignment'];

export const VerifyShopDialog = ({ outlet, onClose }: VerifyShopDialogProps) => {
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!outlet) return;
    setSubmitting(true);
    const result = await verificationService.verifyShop(outlet);
    setSubmitting(false);
    toast.info('Verification placeholder', { description: result.message });
    onClose();
  };

  return (
    <Dialog open={outlet !== null} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent className="max-w-md sm:rounded-xl" data-testid="verify-shop-dialog">
        <DialogHeader className="text-left">
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <DialogTitle>Verify entire shop</DialogTitle>
          <DialogDescription>
            {outlet?.outletName} <span className="tabular">({outlet?.outletCode})</span> will be verified in one action, covering:
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-2 rounded-lg border bg-slate-50 p-3">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-green-700" /> {item}
            </li>
          ))}
        </ul>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" className="h-10" onClick={onClose} disabled={submitting} data-testid="verify-dialog-cancel">
            Cancel
          </Button>
          <Button className="h-10" onClick={handleConfirm} disabled={submitting} data-testid="verify-dialog-confirm">
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Verify shop
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
