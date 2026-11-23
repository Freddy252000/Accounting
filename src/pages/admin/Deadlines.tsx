import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { deadlines } from '../../data/mock';
import type { Priority } from '../../types';
import { date, daysUntil, relativeDays } from '../../lib/format';
import { Badge, Chips, PageHead, PriorityBadge } from '../../components/ui';

const filters = ['All', 'High', 'Medium', 'Low'] as const;

export default function AdminDeadlines() {
  const { clients } = useData();
  const [p, setP] = useState<(typeof filters)[number]>('All');
  const rows = deadlines
    .filter((d) => p === 'All' || d.priority === (p as Priority))
    .sort((a, b) => a.date.localeCompare(b.date));

  const weeks = [
    { label: 'Next 14 days', test: (n: number) => n <= 14 },
    { label: '15 – 45 days', test: (n: number) => n > 14 && n <= 45 },
    { label: 'Later', test: (n: number) => n > 45 },
  ];

  return (
    <>
      <PageHead title="Deadlines" subtitle="HMRC and Companies House dates across all clients." actions={<Chips options={filters} value={p} onChange={setP} />} />
      <div className="grid g-3">
        {weeks.map((w) => {
          const items = rows.filter((d) => w.test(daysUntil(d.date)));
          return (
            <div key={w.label} className="card" style={{ background: 'var(--surface-2)' }}>
              <div className="card-head" style={{ paddingBottom: 12 }}>
                <h3>{w.label}</h3>
                <Badge tone="gray">{items.length}</Badge>
              </div>
              <div className="stack" style={{ gap: 10, padding: '0 14px 14px' }}>
                {items.map((d) => {
                  const c = clients.find((x) => x.id === d.clientId);
                  return (
                    <div key={d.id} className="card card-pad" style={{ padding: 14 }}>
                      <div className="between" style={{ alignItems: 'flex-start' }}>
                        <div className="strong" style={{ fontSize: 13 }}>{d.title}</div>
                        <PriorityBadge p={d.priority} />
                      </div>
                      <Link to={`/admin/clients/${d.clientId}`} className="link" style={{ fontSize: 13, marginTop: 6 }}>{c?.company ?? c?.name}</Link>
                      <div className="subtle" style={{ marginTop: 4 }}>{date(d.date)} · {relativeDays(d.date)}</div>
                    </div>
                  );
                })}
                {!items.length && <div className="subtle" style={{ textAlign: 'center', padding: 16 }}>Nothing here</div>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
