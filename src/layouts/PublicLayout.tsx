import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Lock, Mail, Menu, Phone, X } from 'lucide-react';
import { Logo } from '../components/Logo';
import { ThemePicker, ThemeToggle } from '../components/ThemePicker';

const links = [
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="container">
          <Logo />
          <nav className="site-nav">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="site-actions">
            <ThemeToggle />
            <ThemePicker />
            <a href="tel:08002461001" className="btn btn-ghost hide-sm">
              <Phone size={16} /> 0800 246 1001
            </a>
            <Link to="/login" className="btn btn-primary hide-sm">
              <Lock size={16} /> Client Login
            </Link>
          </div>
          <button className="icon-btn mobile-nav" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {open && (
          <div className="container mobile-menu">
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
            <Link to="/login" className="btn btn-primary" style={{ marginTop: 8 }}>
              <Lock size={16} /> Client Login
            </Link>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="stack" style={{ gap: 14 }}>
              <Logo light tagline="Chartered Accountants" />
              <p style={{ maxWidth: 340 }}>
                Online accounting, tax and payroll for UK individuals and businesses, with a real accountant behind every return.
              </p>
              <span className="row" style={{ gap: 8 }}>
                <Phone size={15} /> 0800 246 1001
              </span>
              <span className="row" style={{ gap: 8 }}>
                <Mail size={15} /> hello@clearledger.example
              </span>
            </div>
            <div>
              <h4>Services</h4>
              <Link to="/services">Self Assessment</Link>
              <Link to="/services">VAT Returns</Link>
              <Link to="/services">Corporation Tax</Link>
              <Link to="/services">Payroll</Link>
              <Link to="/services">Bookkeeping</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/about">About us</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/login">Client login</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <a href="#">Privacy policy</a>
              <a href="#">Terms of engagement</a>
              <a href="#">Cookie policy</a>
              <a href="#">Complaints</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ClearLedger UK Ltd. Demo site with mock data.</span>
            <span>256-bit SSL · UK data residency · UK GDPR</span>
          </div>
        </div>
      </footer>
    </>
  );
}
