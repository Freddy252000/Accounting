import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, User } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { ThemePicker, ThemeToggle } from '../../components/ThemePicker';
import { useAuth, type Role } from '../../context/AuthContext';

/** Demo login: no credentials are checked or stored, it only picks which area to open. */
export default function Login() {
  const [role, setRole] = useState<Role>('client');
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    login(role);
    nav(role === 'admin' ? '/admin' : '/portal');
  };

  return (
    <div className="auth">
      <div className="auth-side">
        <Logo light tagline="Chartered Accountants" />
        <div>
          <h2 style={{ fontSize: 34, fontWeight: 800, marginBottom: 16 }}>Your tax affairs, organised.</h2>
          <ul className="check-list">
            {['Track every return in real time', 'Never miss an HMRC deadline', 'Upload documents securely', 'Chat with your accountant'].map((x) => (
              <li key={x} style={{ color: '#c3d1ea' }}><CheckCircle2 size={18} /> {x}</li>
            ))}
          </ul>
        </div>
        <p style={{ color: '#8ea2c6', fontSize: 13 }}>Protected with 256-bit encryption · UK GDPR</p>
      </div>
      <div className="auth-main">
        <div className="auth-tools row" style={{ gap: 8 }}>
          <ThemeToggle />
          <ThemePicker />
        </div>
        <form onSubmit={submit} className="stack" style={{ width: 'min(420px, 100%)', gap: 20 }}>
          <div>
            <h1 className="heading" style={{ fontSize: 28, fontWeight: 800 }}>Welcome back</h1>
            <p className="muted" style={{ marginTop: 6 }}>Demo mode — choose an area to explore. No password needed.</p>
          </div>
          <div className="stack" style={{ gap: 10 }}>
            {([
              { r: 'client', icon: User, t: 'Client portal', s: 'Signed in as James Whitmore, Whitmore Digital Ltd' },
              { r: 'admin', icon: Briefcase, t: 'Practice admin panel', s: 'Signed in as Olivia Bennett, Managing Partner' },
            ] as const).map(({ r, icon: I, t, s }) => (
              <button type="button" key={r} className={`role-option ${role === r ? 'selected' : ''}`} onClick={() => setRole(r)}>
                <span className={`ic-box ${role === r ? 'ic-accent' : 'ic-blue'}`}><I size={20} /></span>
                <span>
                  <span className="strong" style={{ display: 'block' }}>{t}</span>
                  <span className="subtle">{s}</span>
                </span>
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-lg">
            Continue <ArrowRight size={18} />
          </button>
          <a href="/" className="subtle" style={{ textAlign: 'center' }}>← Back to website</a>
        </form>
      </div>
    </div>
  );
}
