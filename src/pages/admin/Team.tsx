import { Mail } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { team } from '../../data/mock';
import { money } from '../../lib/format';
import { Avatar, Badge, PageHead, Progress } from '../../components/ui';

export default function AdminTeam() {
  const { clients, filings } = useData();
  return (
    <>
      <PageHead title="Team" subtitle={`${team.length} people`} />
      <div className="grid g-3">
        {team.map((t) => {
          const managed = clients.filter((c) => c.manager === t.id && c.status !== 'Inactive');
          const open = filings.filter((f) => f.assignee === t.id && f.status !== 'Submitted' && f.status !== 'Accepted');
          const review = open.filter((f) => f.status === 'Due for Review').length;
          const pct = Math.round((managed.length / t.capacity) * 100);
          return (
            <div className="card card-pad stack" key={t.id}>
              <div className="row">
                <Avatar name={t.name} color={t.color} />
                <div style={{ flex: 1 }}>
                  <div className="strong">{t.name}</div>
                  <div className="subtle">{t.role}</div>
                </div>
              </div>
              <div className="grid g-3" style={{ gap: 8, textAlign: 'center' }}>
                <div><div style={{ fontSize: 20, fontWeight: 800 }}>{managed.length}</div><div className="subtle">Clients</div></div>
                <div><div style={{ fontSize: 20, fontWeight: 800 }}>{open.length}</div><div className="subtle">Open filings</div></div>
                <div><div style={{ fontSize: 20, fontWeight: 800 }}>{money(managed.reduce((s, c) => s + c.monthlyFee, 0), true)}</div><div className="subtle">MRR</div></div>
              </div>
              <div>
                <div className="between subtle" style={{ marginBottom: 6 }}><span>Capacity</span><span>{managed.length}/{t.capacity}</span></div>
                <Progress value={pct} />
              </div>
              <div className="between">
                {review ? <Badge tone="blue">{review} awaiting review</Badge> : <Badge tone="green">Up to date</Badge>}
                <a className="link" href={`mailto:${t.email}`}><Mail size={14} /> Email</a>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
