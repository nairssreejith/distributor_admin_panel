// Edit agencyName to rebrand the whole app (title, sidebar, login, PWA manifest).
const agencyName = 'ABC';

export const APP_CONFIG = {
  agencyName,
  appName: `${agencyName} Outlet Manager`,
  shortName: `${agencyName} Outlets`,
  description: `Outlet management admin panel for ${agencyName} distribution agency`,
  version: '0.1.0',
  themeColor: '#1E3A8A',
  backgroundColor: '#F8FAFC',
  country: 'United Arab Emirates',
  locale: 'en-AE',
  timeZone: 'Asia/Dubai',
  phoneCountryCode: '+971',
  maxImportFileSizeMb: 10,
} as const;
