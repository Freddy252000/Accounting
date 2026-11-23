import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarClock, FileCheck2, FolderOpen, LayoutDashboard, MessageSquare, Receipt, Settings, Users, UserCog } from 'lucide-react';
import AppShell, { type NavItem } from './AppShell';
import { useData } from '../context/DataContext';
import { SearchInput } from '../components/ui';
import { team } from '../data/mock';

export default function AdminLayout() {
  const { threads, documents, invoices, filings } = useData();
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const me = team[0];

  const nav: NavItem[] = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true, section: 'Practice' },
    { to: '/admin/clients', label: 'Clients', icon: Users },
    { to: '/admin/filings', label: 'Filings', icon: FileCheck2, count: filings.filter((f) => f.status === 'Due for Review').length },
    { to: '/admin/deadlines', label: 'Deadlines', icon: CalendarClock },
    { to: '/admin/documents', label: 'Documents', icon: FolderOpen, count: documents.filter((d) => d.status === 'Pending Review').length },
    { to: '/admin/invoices', label: 'Invoices', icon: Receipt, count: invoices.filter((i) => i.status === 'Overdue').length, section: 'Finance' },
    { to: '/admin/messages', label: 'Messages', icon: MessageSquare, count: threads.filter((t) => t.unread).length },
    { to: '/admin/team', label: 'Team', icon: UserCog, section: 'Firm' },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <AppShell
      variant="admin"
      nav={nav}
      user={{ name: me.name, subtitle: 'Managing Partner', color: me.color }}
      topbarRight={
        <form
          style={{ width: 'min(360px, 100%)', marginRight: 'auto' }}
          onSubmit={(e) => {
            e.preventDefault();
            navigate(`/admin/clients?q=${encodeURIComponent(q)}`);
          }}
        >
          <SearchInput value={q} onChange={setQ} placeholder="Search clients and press Enter…" />
        </form>
      }
    />
  );
}
