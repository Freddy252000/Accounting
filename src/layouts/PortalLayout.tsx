import { Link } from 'react-router-dom';
import { Calculator, CalendarClock, CreditCard, FileText, FolderOpen, LayoutDashboard, MessageSquare, Receipt, Settings, ShieldCheck, Upload } from 'lucide-react';
import AppShell, { type NavItem } from './AppShell';
import { useData } from '../context/DataContext';
import { CURRENT_CLIENT_ID } from '../data/mock';

export default function PortalLayout() {
  const { clients, threads } = useData();
  const me = clients.find((c) => c.id === CURRENT_CLIENT_ID)!;
  const unread = threads.filter((t) => t.clientId === me.id && t.unread).length;

  const nav: NavItem[] = [
    { to: '/portal', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/portal/filings', label: 'Tax Filings', icon: FileText },
    { to: '/portal/self-assessment', label: 'Self Assessment', icon: Calculator },
    { to: '/portal/vat', label: 'VAT Return', icon: Receipt },
    { to: '/portal/deadlines', label: 'HMRC Deadlines', icon: CalendarClock },
    { to: '/portal/documents', label: 'Documents', icon: FolderOpen },
    { to: '/portal/messages', label: 'Messages', icon: MessageSquare, count: unread },
    { to: '/portal/billing', label: 'Billing', icon: CreditCard },
    { to: '/portal/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <AppShell
      variant="portal"
      nav={nav}
      user={{ name: me.name, subtitle: `Director · ${me.company}`, color: '#0b2a5b' }}
      sidebarExtra={
        <div className="card card-pad row" style={{ alignItems: 'flex-start', boxShadow: 'none' }}>
          <ShieldCheck size={22} style={{ flexShrink: 0, color: 'var(--accent)' }} />
          <div>
            <div className="strong" style={{ fontSize: 13 }}>Secure client portal</div>
            <div className="subtle" style={{ fontSize: 12 }}>Your data is encrypted and protected in line with UK GDPR.</div>
          </div>
        </div>
      }
      topbarRight={
        <Link to="/portal/documents" className="btn btn-green btn-sm">
          <Upload size={15} /> Secure upload
        </Link>
      }
    />
  );
}
