import { Award, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';
import { team } from '../../data/mock';
import { Avatar } from '../../components/ui';

const values = [
  { icon: ShieldCheck, t: 'Accuracy first', s: 'Every return is prepared and reviewed by qualified accountants.' },
  { icon: HeartHandshake, t: 'Plain English', s: 'No jargon. We explain what you owe and why.' },
  { icon: Award, t: 'Chartered standards', s: 'Regulated, insured and bound by professional ethics.' },
  { icon: MapPin, t: 'UK based', s: 'A team in London and Manchester, data stored in the UK.' },
];

export default function About() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 780 }}>
          <span className="eyebrow">About us</span>
          <h1>Accountants who answer the phone</h1>
          <p className="lead" style={{ margin: '0 auto' }}>
            ClearLedger UK was founded to give freelancers and small businesses big-firm expertise with a modern, transparent online service.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container grid g-4">
          {[['1,200+', 'Active clients'], ['£3.4m', 'Tax saved for clients last year'], ['99.6%', 'Returns filed on time'], ['4.8/5', 'Average client rating']].map(([v, l]) => (
            <div className="card card-pad" key={l} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--navy-800)' }}>{v}</div>
              <div className="muted">{l}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-title"><h2>What we stand for</h2></div>
          <div className="grid g-4">
            {values.map(({ icon: I, t, s }) => (
              <div className="card service-card" key={t}>
                <span className="ic-box ic-green"><I size={22} /></span>
                <h3>{t}</h3>
                <p className="muted">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="section-title"><h2>Meet the team</h2></div>
          <div className="grid g-3">
            {team.map((m) => (
              <div className="card card-pad row" key={m.id}>
                <Avatar name={m.name} color={m.color} />
                <div>
                  <div className="strong">{m.name}</div>
                  <div className="subtle">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
