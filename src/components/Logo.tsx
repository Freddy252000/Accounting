import { Link } from 'react-router-dom';

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" style={{ fill: 'var(--logo-bg)' }} />
      <path d="M21.5 10.5a8 8 0 1 0 0 11" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M13 16.5l2.6 2.6 5.4-5.6" fill="none" style={{ stroke: 'var(--accent-light)' }} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ to = '/', light = false, tagline }: { to?: string; light?: boolean; tagline?: string }) {
  return (
    <Link to={to} className="row" style={{ gap: 10 }}>
      <LogoMark />
      <span style={{ lineHeight: 1.05 }}>
        <span style={{ fontWeight: 800, fontSize: 19, letterSpacing: '-0.02em', color: light ? '#fff' : 'var(--heading)' }}>
          ClearLedger <span style={{ color: 'var(--accent)' }}>UK</span>
        </span>
        {tagline && (
          <span style={{ display: 'block', fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: light ? '#8ea2c6' : 'var(--text-3)', marginTop: 3 }}>
            {tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
