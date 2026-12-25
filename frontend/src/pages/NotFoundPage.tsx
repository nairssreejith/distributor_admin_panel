import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center" data-testid="not-found-page">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
        <Compass className="h-6 w-6" />
      </span>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="mt-1 text-sm text-muted-foreground">The page you are looking for does not exist.</p>
      <Button asChild className="mt-6 h-10" data-testid="not-found-home-button">
        <Link to="/admin/dashboard">Go to dashboard</Link>
      </Button>
    </div>
  );
}
