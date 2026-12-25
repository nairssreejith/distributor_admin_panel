// MOCK DATA: replace with Firebase reads in the data phase.
import type { Outlet, VerificationStatus } from '@/types';

const ROUTES = [
  { name: 'DXB-R01 Deira Central', emirate: 'Dubai', area: 'Deira', salesman: 'Tariq Mansoor' },
  { name: 'DXB-R03 Al Barsha', emirate: 'Dubai', area: 'Al Barsha', salesman: 'Rajesh Nair' },
  { name: 'SHJ-R04 Al Nahda', emirate: 'Sharjah', area: 'Al Nahda', salesman: 'Bilal Ahmed' },
  { name: 'AUH-R02 Mussafah', emirate: 'Abu Dhabi', area: 'Mussafah', salesman: 'Imran Shaikh' },
  { name: 'AJM-R01 Al Nuaimiya', emirate: 'Ajman', area: 'Al Nuaimiya', salesman: 'Faisal Al Hammadi' },
];

const CHANNELS = [
  { name: 'Traditional Trade', subs: ['Grocery', 'Mini Market', 'Wholesale'], hierarchy: 'Independent Retail' },
  { name: 'Modern Trade', subs: ['Supermarket', 'Hypermarket', 'Convenience'], hierarchy: 'Key Account' },
  { name: 'HoReCa', subs: ['Cafeteria', 'Restaurant', 'Café'], hierarchy: 'Food Service' },
];

const OWNERS = [
  'Mohammed Al Suwaidi', 'Abdul Rahman K.', 'Suresh Pillai', 'Ahmed Hassan', 'Yousef Al Marri',
  'Shabeer Ali', 'Khalid Ibrahim', 'Naveen Kumar', 'Omar Farooq', 'Hamad Al Ketbi',
  'Sajid Mehmood', 'Ravi Menon', 'Ali Abdulla', 'Faheem Akhtar', 'Saeed Al Nuaimi',
];

const MOBILE_PREFIXES = ['50', '52', '54', '55', '56', '58'];

// [outlet name, route index, channel index, sub-channel index]
const SEEDS: Array<[string, number, number, number]> = [
  ['Al Madina Supermarket - Al Rigga', 0, 1, 0],
  ['Golden Oasis Grocery - Deira', 0, 0, 0],
  ['Al Ras Spice Trading', 0, 0, 2],
  ['Naif Mini Mart', 0, 0, 1],
  ['Baniyas Square Cafeteria', 0, 2, 0],
  ['Al Muraqqabat Foodstuff', 0, 0, 0],
  ['Bait Al Khair Mini Mart - Al Barsha', 1, 0, 1],
  ['Barsha Heights Supermarket', 1, 1, 0],
  ['Seven Star Cafeteria - Al Barsha', 1, 2, 0],
  ['Al Barsha Fresh Market', 1, 1, 1],
  ['Tecom Express Grocery', 1, 1, 2],
  ['Mall Road Restaurant', 1, 2, 1],
  ['Al Nahda Family Supermarket', 2, 1, 0],
  ['Rolla Star Grocery', 2, 0, 0],
  ['Sharjah Corniche Café', 2, 2, 2],
  ['Al Taawun Mini Mart', 2, 0, 1],
  ['Nahda Park Foodstuff', 2, 0, 0],
  ['Al Qasba Convenience', 2, 1, 2],
  ['Mussafah Workers Grocery', 3, 0, 0],
  ['Al Ain Road Hypermarket', 3, 1, 1],
  ['M-40 Cafeteria', 3, 2, 0],
  ['Industrial Area Mini Mart', 3, 0, 1],
  ['Capital Fresh Supermarket', 3, 1, 0],
  ['Al Mafraq Restaurant', 3, 2, 1],
  ['Ajman Pearl Supermarket', 4, 1, 0],
  ['Al Nuaimiya Grocery', 4, 0, 0],
  ['Corniche Tea House', 4, 2, 2],
  ['Al Rashidiya Mini Mart', 4, 0, 1],
  ['Ajman Bay Convenience', 4, 1, 2],
  ['Al Jurf Foodstuff Wholesale', 4, 0, 2],
];

const STATUS_CYCLE: VerificationStatus[] = ['verified', 'pending', 'verified', 'pending', 'not_submitted', 'verified', 'pending'];
const HOUR = 60 * 60 * 1000;

const buildPhone = (index: number): string => {
  const prefix = MOBILE_PREFIXES[index % MOBILE_PREFIXES.length];
  const rest = String(4810273 + index * 130517).slice(-7);
  return `+971${prefix}${rest}`;
};

export const buildMockOutlets = (): Outlet[] => {
  const now = Date.parse('2026-12-25T10:00:00+04:00');
  return SEEDS.map(([outletName, routeIndex, channelIndex, subIndex], index) => {
    const route = ROUTES[routeIndex];
    const channel = CHANNELS[channelIndex];
    const status = STATUS_CYCLE[index % STATUS_CYCLE.length];
    const lastUpdated = new Date(now - (index * 5 + 1) * HOUR).toISOString();
    const submittedAt = status === 'not_submitted' ? null : new Date(now - (index * 5 + 3) * HOUR).toISOString();
    return {
      id: `outlet-${index + 1}`,
      outletCode: `OC-${10241 + index * 7}`,
      outletName,
      customerHierarchy: `UAE / ${route.emirate} / ${channel.hierarchy}`,
      channelName: channel.name,
      subChannelName: channel.subs[subIndex],
      salesmanName: route.salesman,
      routeName: route.name,
      ownerName: OWNERS[index % OWNERS.length],
      ownerPhone: buildPhone(index),
      photoUrl: status === 'not_submitted' ? null : `/mock-shops/shop-${(index % 5) + 1}.jpg`,
      status,
      emirate: route.emirate,
      lastUpdated,
      submittedAt,
      verifiedAt: status === 'verified' ? lastUpdated : null,
      verifiedBy: status === 'verified' ? 'Admin User' : null,
    };
  });
};
