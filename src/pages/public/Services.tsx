import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { services } from './Home';

const details: Record<string, string[]> = {
  'Self Assessment': ['SA100 and supplementary pages', 'Rental income (SA105) & capital gains', 'Payments on account planning', 'HMRC correspondence handled'],
  'VAT Returns': ['VAT registration & deregistration', 'Flat Rate / Cash Accounting advice', 'MTD bridging & submissions', 'Quarterly 9-box review'],
  'Corporation Tax': ['CT600 preparation & iXBRL', 'Capital allowances & R&D relief', 'Director remuneration planning', 'Payment deadline reminders'],
  Bookkeeping: ['Bank reconciliation', 'Xero, QuickBooks & FreeAgent', 'Receipt capture from your phone', 'Monthly management reports'],
  'Payroll & RTI': ['FPS & EPS submissions', 'Auto-enrolment pensions', 'P60, P45 and P11D', 'CIS returns for contractors'],
  'Annual Accounts': ['Statutory accounts (FRS 102 / 105)', 'Companies House filing', 'Confirmation statements', 'Dormant company accounts'],
};

export default function Services() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <span className="eyebrow">Services</span>
          <h1>Everything your finances need</h1>
          <p className="lead" style={{ margin: '0 auto' }}>
            Pick a single service or bundle them into a plan. Every client gets a named accountant and access to the secure portal.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container grid g-2">
          {services.map(({ icon: I, title, text }) => (
            <div className="card service-card" key={title}>
              <div className="row">
                <span className="ic-box ic-green"><I size={22} /></span>
                <h3>{title}</h3>
              </div>
              <p className="muted">{text}</p>
              <ul className="check-list">
                {details[title].map((d) => (
                  <li key={d}><CheckCircle2 size={17} /> {d}</li>
                ))}
              </ul>
              <Link to="/pricing" className="link" style={{ marginTop: 8 }}>
                See pricing <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
