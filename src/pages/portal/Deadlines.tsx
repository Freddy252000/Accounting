import { CalendarDays } from 'lucide-react';
import { CURRENT_CLIENT_ID, deadlines } from '../../data/mock';
import { date, daysUntil, relativeDays } from '../../lib/format';
import { Badge, PageHead, PriorityBadge } from '../../components/ui';

export default function PortalDeadlines() {
  const mine = deadlines.filter((d) => d.clientId === CURRENT_CLIENT_ID).sort((a, b) => a.date.localeCompare(b.date));
  const byMonth = mine.reduce<Record<string, typeof mine>>((acc, d) => {
    const k = date(d.date, { month: 'long', year: 'numeric' });
    (acc[k] ||= []).push(d);
    return acc;
  }, {});

  return (
    <>
      <PageHead title="HMRC deadlines" subtitle="Filing and payment dates for you and your company. We’ll remind you 30, 14 and 3 days before each one." />
      <div className="stack" style={{ gap: 24 }}>
        {Object.entries(byMonth).map(([month, items]) => (
          <div key={month}>
            <h3 style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--text-3)', marginBottom: 10 }}>{month}</h3>
            <div className="card" style={{ padding: '0 20px' }}>
              {items.map((d) => {
                const days = daysUntil(d.date);
                return (
                  <div className="list-item" key={d.id}>
                    <div style={{ width: 56, textAlign: 'center' }}>
                      <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy-800)' }}>{date(d.date, { day: 'numeric' })}</div>
                      <div className="subtle">{date(d.date, { weekday: 'short' })}</div>
                    </div>
                    <span className="ic-box ic-amber"><CalendarDays size={18} /></span>
                    <div style={{ flex: 1 }}>
                      <div className="strong">{d.title}</div>
                      <div className="subtle">{d.category}</div>
                    </div>
                    <Badge tone={days <= 14 ? 'red' : days <= 45 ? 'amber' : 'gray'}>{relativeDays(d.date)}</Badge>
                    <PriorityBadge p={d.priority} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
