import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, CalendarDays, LogOut, Menu, type LucideIcon } from 'lucide-react';
import { TODAY } from '../data/mock';
import { date } from '../lib/format';
import { Logo } from '../components/Logo';
import { Avatar } from '../components/ui';
import { ThemePicker, ThemeToggle } from '../components/ThemePicker';
import { useAuth } from '../context/AuthContext';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  count?: number;
  end?: boolean;
  section?: string;
}

interface Props {
  variant: 'portal' | 'admin';
  nav: NavItem[];
  user: { name: string; subtitle: string; color?: string };
  sidebarExtra?: ReactNode;
  topbarRight?: ReactNode;
}

export default function AppShell({ variant, nav, user, sidebarExtra, topbarRight }: Props) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className={`shell ${variant}`}>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <Logo to={variant === 'admin' ? '/admin' : '/portal'} light={variant === 'admin'} tagline={variant === 'admin' ? 'Practice Admin' : 'Client Portal'} />
        </div>
        {nav.map((n) => (
          <div key={n.to}>
            {n.section && <div className="nav-section">{n.section}</div>}
            <NavLink to={n.to} end={n.end} className="nav-link">
              <n.icon size={19} />
              {n.label}
              {!!n.count && <span className="count">{n.count}</span>}
            </NavLink>
          </div>
        ))}
        <div className="sidebar-foot">
          {sidebarExtra}
          <div className="user-chip">
            <Avatar name={user.name} color={user.color} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="strong" style={{ fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
              <div className="subtle" style={{ fontSize: 12 }}>{user.subtitle}</div>
            </div>
            <button
              className="btn btn-ghost btn-sm"
              title="Sign out"
              aria-label="Sign out"
              style={variant === 'admin' ? { color: '#8ea2c6' } : undefined}
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={18} />
          </button>
          <div style={{ flex: 1 }} />
          {topbarRight}
          <span className="topbar-date">
            <CalendarDays size={15} />
            {date(TODAY, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
          <ThemeToggle />
          <ThemePicker />
          <button className="icon-btn" aria-label="Notifications">
            <Bell size={18} />
            <span className="dot" />
          </button>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
