import { APP_CONFIG } from './appConfig';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: APP_CONFIG.timeZone,
});

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: APP_CONFIG.timeZone,
});

const numberFormatter = new Intl.NumberFormat(APP_CONFIG.locale);

export const formatDate = (iso: string | null): string => (iso ? dateFormatter.format(new Date(iso)) : '—');

export const formatDateTime = (iso: string | null): string => {
  if (!iso) return '—';
  const date = new Date(iso);
  return `${dateFormatter.format(date)}, ${timeFormatter.format(date)}`;
};

export const formatRelativeTime = (iso: string): string => {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
};

export const formatNumber = (value: number): string => numberFormatter.format(value);

const toUaeLocalDigits = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('971')) return digits.slice(3);
  return digits.replace(/^0/, '');
};

// UAE mobile: +971 5X XXX XXXX
export const formatPhone = (raw: string): string => {
  const local = toUaeLocalDigits(raw);
  if (local.length !== 9) return raw;
  return `${APP_CONFIG.phoneCountryCode} ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
};

export const toTelHref = (raw: string): string => `tel:${APP_CONFIG.phoneCountryCode}${toUaeLocalDigits(raw)}`;

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const getInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

export const percentOf = (part: number, total: number): number => (total === 0 ? 0 : Math.round((part / total) * 100));
