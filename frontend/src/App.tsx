import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  return (
    <TooltipProvider delayDuration={200}>
      <AppRoutes />
      <Toaster position="top-right" theme="light" richColors closeButton />
    </TooltipProvider>
  );
}
