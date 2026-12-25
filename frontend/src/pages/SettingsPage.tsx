import { useEffect, useState, type ReactNode } from 'react';
import { Loader2, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminProfile, AgencyInfo } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionCard } from '@/components/common/SectionCard';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { useAsync } from '@/hooks/useAsync';
import { settingsService } from '@/services/settingsService';
import { APP_CONFIG } from '@/utils/appConfig';
import { firebaseProjectId } from '@/services/firebase/config';

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  readOnly?: boolean;
}

const Field = ({ id, label, value, onChange, placeholder, type = 'text', readOnly }: FieldProps) => (
  <div className="space-y-1.5">
    <Label htmlFor={id}>{label}</Label>
    <Input
      id={id}
      type={type}
      value={value}
      readOnly={readOnly}
      placeholder={placeholder}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      className="h-10 bg-white read-only:bg-slate-50 read-only:text-muted-foreground"
      data-testid={`settings-${id}-input`}
    />
  </div>
);

const InfoRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="text-right font-medium">{children}</dd>
  </div>
);

const isStandalone = (): boolean =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

const SettingsForm = ({ initialAgency, initialProfile }: { initialAgency: AgencyInfo; initialProfile: AdminProfile }) => {
  const [agency, setAgency] = useState(initialAgency);
  const profile = initialProfile;
  const [saving, setSaving] = useState(false);
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    setStandalone(isStandalone());
  }, []);

  const setAgencyField = (key: keyof AgencyInfo) => (value: string) => setAgency((a) => ({ ...a, [key]: value }));
  const noop = () => undefined;

  const handleSave = async () => {
    setSaving(true);
    await settingsService.save();
    setSaving(false);
    toast.info('Agency settings placeholder', { description: 'Saving agency details will be enabled in a later phase.' });
  };

  return (
    <div className="space-y-5">
      <SectionCard title="Agency information" description="Shown across the panel and on reports" testId="settings-agency-section">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="agency-name" label="Agency name" value={agency.agencyName} onChange={setAgencyField('agencyName')} />
          <Field id="legal-name" label="Legal name" value={agency.legalName} onChange={setAgencyField('legalName')} placeholder="Registered company name" />
          <Field id="trade-license" label="Trade licence number" value={agency.tradeLicense} onChange={setAgencyField('tradeLicense')} placeholder="Trade licence number" />
          <Field id="emirate" label="Emirate" value={agency.emirate} onChange={setAgencyField('emirate')} placeholder="Dubai" />
          <Field id="agency-email" label="Contact email" type="email" value={agency.email} onChange={setAgencyField('email')} placeholder="info@company.ae" />
          <Field id="agency-phone" label="Contact phone" type="tel" value={agency.phone} onChange={setAgencyField('phone')} placeholder="+971 4 123 4567" />
          <div className="sm:col-span-2">
            <Field id="address" label="Office address" value={agency.address} onChange={setAgencyField('address')} placeholder="Building, street, area" />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Admin profile" description="From your Firebase admin record. Changes are made by a trusted administrator in the Firebase console." testId="settings-profile-section">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="full-name" label="Full name" value={profile.fullName} onChange={noop} placeholder="Not set (displayName)" readOnly />
          <Field id="admin-email" label="Email" type="email" value={profile.email} onChange={noop} readOnly />
          <Field id="admin-phone" label="Mobile number" type="tel" value={profile.phone} onChange={noop} placeholder="Not set (phone)" readOnly />
          <Field id="role" label="Role" value={`${profile.role}${profile.isActive ? ' · Active' : ' · Inactive'}`} onChange={noop} readOnly />
          <div className="sm:col-span-2">
            <Field id="admin-uid" label="User ID" value={profile.uid} onChange={noop} readOnly />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Application information" testId="settings-app-section">
        <dl className="divide-y">
          <InfoRow label="Application">{APP_CONFIG.appName}</InfoRow>
          <InfoRow label="Version"><span className="tabular">{APP_CONFIG.version}</span></InfoRow>
          <InfoRow label="Region">{APP_CONFIG.country}</InfoRow>
          <InfoRow label="Date format">DD/MM/YYYY · Gulf Standard Time</InfoRow>
          <InfoRow label="Firebase project"><span data-testid="settings-firebase-project">{firebaseProjectId}</span></InfoRow>
          <InfoRow label="Outlet data">Sample data until Excel import is enabled</InfoRow>
          <InfoRow label="Running as">
            <span data-testid="settings-display-mode">{standalone ? 'Installed app' : 'Browser'}</span>
          </InfoRow>
        </dl>
        <div className="mt-4 flex gap-3 rounded-lg border bg-slate-50 p-3 text-sm" data-testid="settings-install-help">
          <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div className="space-y-1 text-muted-foreground">
            <p><span className="font-medium text-foreground">iPhone:</span> open in Safari, tap Share, then Add to Home Screen.</p>
            <p><span className="font-medium text-foreground">Android:</span> open in Chrome, tap the menu, then Install app.</p>
          </div>
        </div>
      </SectionCard>

      <div className="flex justify-end">
        <Button className="h-10 w-full sm:w-auto" onClick={handleSave} disabled={saving} data-testid="settings-save-button">
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save changes
        </Button>
      </div>
    </div>
  );
};

const loadSettings = async () => {
  const [agency, profile] = await Promise.all([settingsService.getAgencyInfo(), settingsService.getAdminProfile()]);
  return { agency, profile };
};

export default function SettingsPage() {
  const { data, loading, error, reload } = useAsync(loadSettings);
  return (
    <div className="space-y-5" data-testid="settings-page">
      <PageHeader title="Settings" description="Agency details, your profile and app information" />
      {loading && <LoadingState rows={4} />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {data && <SettingsForm initialAgency={data.agency} initialProfile={data.profile} />}
    </div>
  );
}
