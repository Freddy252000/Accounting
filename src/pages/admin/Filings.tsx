import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { team } from '../../data/mock';
import type { FilingStatus, FilingType } from '../../types';
import { date, daysUntil, money, relativeDays } from '../../lib/format';
import { Badge, Empty, FilingBadge, PageHead, SearchInput, useToast } from '../../components/ui';

const statuses: FilingStatus[] = ['Not Started', 'In Progress', 'Awaiting Client', 'Due for Review', 'Submitted', 'Accepted'];
const typeOptions: (FilingType | 'All types')[] = ['All types', 'Self Assessment', 'VAT Return', 'Corporation Tax (CT600)', 'Confirmation Statement', 'PAYE / RTI', 'Annual Accounts'];

export default function AdminFilings() {
  const { filings, clients, setFilingStatus, assignFiling } = useData();
  const [q, setQ] = useState('');
  const [type, setType] = useState<(typeof typeOptions)[number]>('All types');
  const [status, setStatus] = useState<FilingStatus | 'All statuses'>('All statuses');
  const [assignee, setAssignee] = useState('all');
  const [toast, show] = useToast();
  const client = (id: string) => clients.find((c) => c.id === id);

  const rows = useMemo(
    () =>
      filings
        .filter((f) => type === 'All types' || f.type === type)
        .filter((f) => status === 'All statuses' || f.status === status)
        .filter((f) => assignee === 'all' || f.assignee === assignee)
        .filter((f) => {
          const c = client(f.clientId);
          return `${c?.name} ${c?.company} ${f.period}`.toLowerCase().includes(q.toLowerCase());
        })
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filings, type, status, assignee, q, clients],
  );

  const counts = statuses.map((s) => ({ s, n: filings.filter((f) => f.status === s).length }));

  return (
    <>
      <PageHead title="Filings" subtitle="Track and update every return across the practice." />
      <div className="grid g-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', marginBottom: 20, gap: 12 }}>
        {counts.map(({ s, n }) => (
          <button key={s} className="card card-pad" style={{ textAlign: 'left', cursor: 'pointer', borderColor: status === s ? 'var(--navy-800)' : undefined }} onClick={() => setStatus(status === s ? 'All statuses' : s)}>
            <div className="subtle">{s}</div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>{n}</div>
          </button>
        ))}
      </div>
      <div className="card">
        <div className="card-head wrap" style={{ paddingBottom: 16 }}>
          <div className="row wrap">
            <select className="select" style={{ width: 210 }} value={type} onChange={(e) => setType(e.target.value as typeof type)}>
              {typeOptions.map((t) => <option key={t}>{t}</option>)}
            </select>
            <select className="select" style={{ width: 170 }} value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
              {['All statuses', ...statuses].map((t) => <option key={t}>{t}</option>)}
            </select>
            <select className="select" style={{ width: 170 }} value={assignee} onChange={(e) => setAssignee(e.target.value)}>
              <option value="all">Everyone</option>
              {team.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <SearchInput value={q} onChange={setQ} placeholder="Search client or period…" />
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Client</th><th>Filing</th><th>Due</th><th>Status</th><th>Assignee</th><th className="num">Liability</th></tr>
            </thead>
            <tbody>
              {rows.map((f) => {
                const c = client(f.clientId);
                const open = f.status !== 'Submitted' && f.status !== 'Accepted';
                const days = daysUntil(f.dueDate);
                return (
                  <tr key={f.id}>
                    <td><Link to={`/admin/clients/${f.clientId}`} className="strong">{c?.company ?? c?.name}</Link></td>
                    <td><div>{f.type}</div><div className="subtle">{f.period}</div></td>
                    <td>
                      <div>{date(f.dueDate)}</div>
                      {open && <Badge tone={days <= 14 ? 'red' : days <= 45 ? 'amber' : 'gray'}>{relativeDays(f.dueDate)}</Badge>}
                    </td>
                    <td>
                      <div className="stack" style={{ gap: 6 }}>
                        <FilingBadge status={f.status} />
                        <select
                          className="select"
                          style={{ padding: '5px 8px', fontSize: 12, width: 150 }}
                          value={f.status}
                          onChange={(e) => {
                            setFilingStatus(f.id, e.target.value as FilingStatus);
                            show(`${f.type} → ${e.target.value}`);
                          }}
                        >
                          {statuses.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </td>
                    <td>
                      <select className="select" style={{ padding: '6px 8px', fontSize: 13, width: 160 }} value={f.assignee} onChange={(e) => { assignFiling(f.id, e.target.value); show('Filing reassigned'); }}>
                        {team.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                      </select>
                    </td>
                    <td className="num">{f.amount ? money(f.amount) : <span className="subtle">—</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!rows.length && <Empty>No filings match these filters.</Empty>}
        </div>
      </div>
      {toast}
    </>
  );
}
