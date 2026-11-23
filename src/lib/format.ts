import { TODAY } from '../data/mock';

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const gbp0 = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

export const money = (n: number, whole = false) => (whole ? gbp0 : gbp).format(n);

export const date = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-GB', opts);

export const time = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export const dateTime = (iso: string) => `${date(iso)}, ${time(iso)}`;

export const daysUntil = (iso: string) => {
  const ms = new Date(iso.slice(0, 10)).getTime() - new Date(TODAY).getTime();
  return Math.round(ms / 86_400_000);
};

export const relativeDays = (iso: string) => {
  const d = daysUntil(iso);
  if (d === 0) return 'Due today';
  if (d < 0) return `${Math.abs(d)} day${d === -1 ? '' : 's'} overdue`;
  return `${d} day${d === 1 ? '' : 's'} remaining`;
};

export const fileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
