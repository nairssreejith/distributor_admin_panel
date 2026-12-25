import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/hooks/useAuth';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <TooltipProvider delayDuration={200}>
        <AppRoutes />
        <Toaster position="top-right" theme="light" richColors closeButton />
      </TooltipProvider>
    </AuthProvider>
  );
}
