import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, Eye, EyeOff, Loader2, MapPin, ShieldCheck, Store } from 'lucide-react';
import { Navigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BrandMark } from '@/components/common/BrandMark';
import { authService } from '@/services/authService';
import { useAuth } from '@/hooks/useAuth';
import { SessionLoader } from '@/routes/ProtectedRoute';
import { APP_CONFIG } from '@/utils/appConfig';
import { validateLogin, type LoginErrors } from '@/utils/validation';

const HIGHLIGHTS = [
  { icon: Store, text: 'One directory for every outlet across your routes' },
  { icon: ShieldCheck, text: 'Verify each shop in a single action' },
  { icon: MapPin, text: `Built for distribution in the ${APP_CONFIG.country}` },
];

const BrandPanel = () => (
  <div className="relative hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
    <div className="flex items-center gap-3">
      <BrandMark inverted />
      <span className="text-sm font-semibold">{APP_CONFIG.agencyName} Distribution</span>
    </div>
    <div>
      <h2 className="max-w-md text-3xl font-semibold leading-tight">Outlet management, kept in order.</h2>
      <ul className="mt-8 space-y-4">
        {HIGHLIGHTS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-sm text-blue-100">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10"><Icon className="h-4 w-4" /></span>
            {text}
          </li>
        ))}
      </ul>
    </div>
    <p className="text-xs text-blue-200">{APP_CONFIG.appName} · v{APP_CONFIG.version}</p>
  </div>
);

export default function LoginPage() {
  const location = useLocation();
  const { status, accessError, clearAccessError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const redirectTo = useMemo(() => (location.state as { from?: string } | null)?.from ?? '/admin/dashboard', [location.state]);

  if (status === 'authenticated') return <Navigate to={redirectTo} replace />;
  if (status === 'loading' && !loading) return <SessionLoader />;
  const visibleError = submitError ?? accessError;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateLogin(email, password);
    setErrors(nextErrors);
    setSubmitError(null);
    clearAccessError();
    if (Object.keys(nextErrors).length > 0) return;
    setLoading(true);
    try {
      // Redirect happens once the auth listener confirms the admin session.
      await authService.login(email, password);
    } catch (error) {
      setSubmitError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2" data-testid="login-page">
      <BrandPanel />
      <div className="safe-top flex items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <BrandMark />
            <span className="text-sm font-semibold">{APP_CONFIG.agencyName} Distribution</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Access the {APP_CONFIG.agencyName} outlet admin panel.</p>

          {visibleError && (
            <div role="alert" className="mt-6 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800" data-testid="login-error-alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {visibleError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4" data-testid="login-form">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                placeholder="name@company.ae"
                aria-invalid={Boolean(errors.email)}
                className="h-11 bg-white"
                data-testid="login-email-input"
              />
              {errors.email && <p className="text-sm text-red-700" data-testid="login-email-error">{errors.email}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  className="h-11 bg-white pr-11"
                  data-testid="login-password-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
                  data-testid="login-password-toggle"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-sm text-red-700" data-testid="login-password-error">{errors.password}</p>}
            </div>
            <Button type="submit" className="h-11 w-full" disabled={loading} data-testid="login-submit-button">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
          <p className="mt-8 text-xs text-muted-foreground">Authorised administrators only. Accounts are provisioned by your agency.</p>
        </div>
      </div>
    </div>
  );
}
