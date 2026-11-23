import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { pricingPlans } from '../../data/mock';
import { Chips } from '../../components/ui';

const faqs = [
  { q: 'Are your prices VAT inclusive?', a: 'Prices shown exclude VAT at 20%. Annual billing saves two months.' },
  { q: 'Can I switch plans?', a: 'Yes — upgrade or downgrade any time. Changes apply from your next billing date.' },
  { q: 'Do you deal with HMRC for me?', a: 'Yes. Once you authorise us as your agent we handle HMRC letters, queries and enquiries.' },
  { q: 'Is there a minimum term?', a: 'No. Monthly plans can be cancelled with 30 days’ notice.' },
];

export default function Pricing() {
  const [billing, setBilling] = useState<'Monthly' | 'Annual'>('Monthly');
  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <span className="eyebrow">Pricing</span>
          <h1>Simple, fixed monthly fees</h1>
          <p className="lead" style={{ margin: '0 auto 24px' }}>No hourly billing and no surprises. Every plan includes the client portal and deadline reminders.</p>
          <div style={{ display: 'inline-flex' }}>
            <Chips options={['Monthly', 'Annual'] as const} value={billing} onChange={setBilling} />
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container grid g-4">
          {pricingPlans.map((p) => {
            const price = billing === 'Annual' ? Math.round((p.price * 10) / 12) : p.price;
            return (
              <div key={p.name} className={`card price-card ${p.popular ? 'popular' : ''}`}>
                {p.popular && <span className="tag">Most popular</span>}
                <div>
                  <h3 style={{ fontSize: 20 }}>{p.name}</h3>
                  <p className="subtle" style={{ marginTop: 4 }}>{p.blurb}</p>
                </div>
                <div>
                  <span className="price">£{price}</span>
                  <span className="muted"> /month + VAT</span>
                </div>
                <Link to="/login" className={`btn ${p.popular ? 'btn-green' : 'btn-outline'}`}>Choose {p.name}</Link>
                <ul className="check-list">
                  {p.features.map((f) => (
                    <li key={f}><CheckCircle2 size={17} /> {f}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="container" style={{ maxWidth: 820, marginTop: 72 }}>
          <div className="section-title" style={{ marginBottom: 24 }}>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="stack" style={{ gap: 12 }}>
            {faqs.map((f) => (
              <details key={f.q} className="card card-pad">
                <summary className="strong" style={{ cursor: 'pointer' }}>{f.q}</summary>
                <p className="muted" style={{ marginTop: 10 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
