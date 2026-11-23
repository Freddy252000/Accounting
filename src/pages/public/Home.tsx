import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Building2, CalendarCheck, CheckCircle2, Clock, FileText, Headphones, Landmark,
  Lock, Receipt, ShieldCheck, Star, Users,
} from 'lucide-react';
import { testimonials } from '../../data/mock';

export const services = [
  { icon: FileText, title: 'Self Assessment', text: 'Tax returns for sole traders, landlords, directors and high earners — filed accurately and on time.' },
  { icon: Receipt, title: 'VAT Returns', text: 'Making Tax Digital compliant quarterly VAT returns, registration and scheme advice.' },
  { icon: Landmark, title: 'Corporation Tax', text: 'CT600 preparation and filing, tax planning and payment reminders for limited companies.' },
  { icon: BarChart3, title: 'Bookkeeping', text: 'Clean, reconciled books every month so you always know where your business stands.' },
  { icon: Users, title: 'Payroll & RTI', text: 'Payslips, RTI submissions, pensions auto-enrolment and P60s handled end to end.' },
  { icon: Building2, title: 'Annual Accounts', text: 'Statutory accounts and confirmation statements filed with Companies House.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-green">
              <CheckCircle2 size={14} /> HMRC-authorised tax agent
            </span>
            <h1>
              UK tax &amp; accounts, <em>sorted</em> and stress-free.
            </h1>
            <p className="lead">
              File your Self Assessment, VAT and Corporation Tax online with a dedicated UK accountant. Simple, secure and always on time.
            </p>
            <div className="row wrap" style={{ marginTop: 28 }}>
              <Link to="/login" className="btn btn-green btn-lg">
                Get started <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="btn btn-outline btn-lg">
                Our services
              </Link>
            </div>
            <p className="subtle row" style={{ gap: 6, marginTop: 14 }}>
              <Clock size={14} /> Sign-up takes about 10 minutes
            </p>
            <div className="trust-row">
              {[
                { icon: ShieldCheck, t: 'HMRC compliant', s: 'Making Tax Digital ready' },
                { icon: Lock, t: 'Secure & encrypted', s: '256-bit SSL, UK data centres' },
                { icon: Headphones, t: 'Friendly support', s: 'UK-based accountants' },
              ].map(({ icon: I, t, s }) => (
                <div className="trust-item" key={t}>
                  <span className="ic-box ic-blue">
                    <I size={20} />
                  </span>
                  <div>
                    <strong>{t}</strong>
                    <span>{s}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="card steps-card">
              <h3 style={{ fontSize: 20, textAlign: 'center', marginBottom: 18 }}>Complete your return in 3 simple steps</h3>
              <div className="stack" style={{ gap: 12 }}>
                {[
                  { t: 'Tell us about you', s: 'Basic personal and income details.' },
                  { t: 'Add your income & expenses', s: 'We guide you through what to include.' },
                  { t: 'Review & submit', s: 'We check everything, you approve, we file with HMRC.' },
                ].map((x, i) => (
                  <div className="how-step" key={x.t}>
                    <span className="how-num">{i + 1}</span>
                    <div>
                      <div className="strong">{x.t}</div>
                      <div className="subtle">{x.s}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/login" className="btn btn-green" style={{ width: '100%', marginTop: 18 }}>
                Start your Self Assessment <ArrowRight size={16} />
              </Link>
              <p className="subtle row" style={{ justifyContent: 'center', gap: 6, marginTop: 10 }}>
                <ShieldCheck size={14} /> Secure · Encrypted · HMRC compliant
              </p>
            </div>
            <div className="floating" style={{ left: -48, bottom: -26 }}>
              <span className="ic-box ic-green">
                <CheckCircle2 size={20} />
              </span>
              <div>
                <div className="strong" style={{ fontSize: 13 }}>VAT return submitted</div>
                <div className="subtle">Accepted by HMRC · 2 min ago</div>
              </div>
            </div>
            <div className="floating" style={{ right: -24, top: -44 }}>
              <span className="ic-box ic-amber">
                <CalendarCheck size={20} />
              </span>
              <div>
                <div className="strong" style={{ fontSize: 13 }}>31 Jan deadline</div>
                <div className="subtle">We’ll remind you</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <div className="container">
          <p className="subtle" style={{ textAlign: 'center', marginBottom: 20, fontWeight: 600 }}>Trusted by 1,200+ clients across the UK</p>
          <div className="logos">
            <div><ShieldCheck size={22} /> HMRC authorised agent</div>
            <div><Landmark size={22} /> Chartered accountants</div>
            <div><Lock size={22} /> ICO registered</div>
            <div><Star size={22} /> 4.8/5 client rating</div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Our services</span>
            <h2>Expert support for every UK tax and accounting need</h2>
            <p>From your first Self Assessment to running payroll for a growing team, we handle the paperwork so you can focus on the work.</p>
          </div>
          <div className="grid g-3">
            {services.map(({ icon: I, title, text }) => (
              <div className="card service-card" key={title}>
                <span className="ic-box ic-blue">
                  <I size={22} />
                </span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
                <Link to="/services" className="link" style={{ marginTop: 'auto' }}>
                  Learn more <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid g-2" style={{ alignItems: 'center', gap: 48 }}>
          <div>
            <span className="eyebrow">Your client portal</span>
            <h2 style={{ fontSize: 34, fontWeight: 800, color: 'var(--navy-900)', margin: '10px 0 14px' }}>
              Everything in one secure place
            </h2>
            <p className="muted" style={{ fontSize: 17 }}>
              Track every filing, see upcoming HMRC deadlines, upload receipts from your phone and approve returns with one click.
            </p>
            <ul className="check-list" style={{ marginTop: 22 }}>
              {['Live status of every return', 'Automatic HMRC deadline reminders', 'Secure document upload & storage', 'Message your accountant directly'].map((x) => (
                <li key={x}>
                  <CheckCircle2 size={18} /> {x}
                </li>
              ))}
            </ul>
            <Link to="/login" className="btn btn-primary" style={{ marginTop: 26 }}>
              Try the demo portal <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mock-window">
            <div className="mock-bar"><i /><i /><i /></div>
            <div style={{ padding: 20, background: 'var(--surface-2)' }} className="stack">
              <div className="between">
                <strong>Good morning, James</strong>
                <span className="badge badge-green">All up to date</span>
              </div>
              <div className="grid g-2" style={{ gap: 12 }}>
                <div className="card card-pad">
                  <div className="subtle">Self Assessment 2025/26</div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>75%</div>
                  <div className="progress"><span style={{ width: '75%' }} /></div>
                </div>
                <div className="card card-pad">
                  <div className="subtle">Next VAT deadline</div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>7 Dec</div>
                  <div className="subtle" style={{ color: 'var(--red-600)' }}>14 days remaining</div>
                </div>
              </div>
              <div className="card card-pad stack" style={{ gap: 10 }}>
                {['VAT Return – May–Jul 2026', 'PAYE Month 7', 'Confirmation Statement'].map((x, i) => (
                  <div className="between" key={x}>
                    <span className="row" style={{ gap: 8 }}><FileText size={16} className="muted" /> {x}</span>
                    <span className={`badge ${i === 2 ? 'badge-purple' : 'badge-green'}`}>{i === 2 ? 'Awaiting you' : 'Submitted'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Testimonials</span>
            <h2>What our clients say</h2>
          </div>
          <div className="grid g-3">
            {testimonials.map((t) => (
              <div className="card quote-card" key={t.name}>
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p style={{ fontSize: 15 }}>“{t.quote}”</p>
                <div style={{ marginTop: 'auto' }}>
                  <div className="strong">{t.name}</div>
                  <div className="subtle">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Ready to make tax simple?</h2>
              <p>Join in minutes. Your first consultation is free.</p>
            </div>
            <div className="row wrap">
              <Link to="/login" className="btn btn-green btn-lg">Get started <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn-outline btn-lg">Book a call</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
