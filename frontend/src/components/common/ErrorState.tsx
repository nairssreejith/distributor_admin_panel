import { AlertTriangle, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <div
    role="alert"
    className="flex flex-col items-center justify-center rounded-lg border border-red-200 bg-red-50 px-6 py-10 text-center"
    data-testid="error-state"
  >
    <AlertTriangle className="mb-2 h-6 w-6 text-red-700" />
    <p className="text-sm font-semibold text-red-900">Could not load data</p>
    <p className="mt-1 text-sm text-red-800">{message}</p>
    {onRetry && (
      <Button variant="outline" size="sm" className="mt-4 bg-white" onClick={onRetry} data-testid="error-retry-button">
        <RotateCw className="mr-2 h-4 w-4" /> Try again
      </Button>
    )}
  </div>
);
