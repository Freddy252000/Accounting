import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true); // mock: nothing is sent anywhere
  };
  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 720 }}>
          <span className="eyebrow">Contact</span>
          <h1>Let’s talk about your tax</h1>
          <p className="lead" style={{ margin: '0 auto' }}>Book a free 20-minute consultation or send us a question. We reply within one working day.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container grid g-main">
          <div className="card card-pad">
            {sent ? (
              <div className="empty" style={{ color: 'var(--text)' }}>
                <CheckCircle2 size={44} style={{ color: 'var(--accent)' }} />
                <h3 style={{ marginTop: 12 }}>Thanks — message received</h3>
                <p className="muted" style={{ marginTop: 6 }}>This is a demo, so nothing was actually sent.</p>
                <button className="btn btn-outline" style={{ marginTop: 18 }} onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form className="stack" onSubmit={submit}>
                <div className="grid g-2" style={{ gap: 16 }}>
                  <div className="field"><label>Full name</label><input className="input" required /></div>
                  <div className="field"><label>Email</label><input className="input" type="email" required /></div>
                  <div className="field"><label>Phone (optional)</label><input className="input" /></div>
                  <div className="field">
                    <label>I need help with</label>
                    <select className="select">
                      <option>Self Assessment</option><option>VAT</option><option>Corporation Tax</option><option>Payroll</option><option>Something else</option>
                    </select>
                  </div>
                </div>
                <div className="field"><label>Message</label><textarea className="textarea" required /></div>
                <button className="btn btn-green" style={{ alignSelf: 'flex-start' }}>Send message</button>
              </form>
            )}
          </div>
          <div className="stack">
            {[
              { i: Phone, t: '0800 246 1001', s: 'Free from UK landlines and mobiles' },
              { i: Mail, t: 'hello@clearledger.example', s: 'We reply within one working day' },
              { i: MapPin, t: '20 Example Street, London EC1A 1AA', s: 'Visits by appointment' },
              { i: Clock, t: 'Mon–Fri, 9am–6pm', s: 'Extended hours in January' },
            ].map(({ i: I, t, s }) => (
              <div className="card card-pad row" key={t}>
                <span className="ic-box ic-blue"><I size={20} /></span>
                <div><div className="strong">{t}</div><div className="subtle">{s}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
