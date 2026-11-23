import { useState } from 'react';
import { FileText } from 'lucide-react';
import { useData, teamById } from '../../context/DataContext';
import { CURRENT_CLIENT_ID } from '../../data/mock';
import { date, money, relativeDays } from '../../lib/format';
import { Avatar, Chips, Empty, FilingBadge, PageHead } from '../../components/ui';

const tabs = ['All', 'Open', 'Completed'] as const;

export default function PortalFilings() {
  const { filings } = useData();
  const [tab, setTab] = useState<(typeof tabs)[number]>('All');
  const done = (s: string) => s === 'Submitted' || s === 'Accepted';
  const rows = filings
    .filter((f) => f.clientId === CURRENT_CLIENT_ID)
    .filter((f) => (tab === 'All' ? true : tab === 'Open' ? !done(f.status) : done(f.status)))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <>
      <PageHead title="Tax filings" subtitle="Every return we prepare and submit on your behalf." actions={<Chips options={tabs} value={tab} onChange={setTab} />} />
      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Filing</th>
              <th>Status</th>
              <th>Due</th>
              <th>Submitted</th>
              <th className="num">Liability</th>
              <th>Accountant</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((f) => {
              const t = teamById(f.assignee);
              return (
                <tr key={f.id}>
                  <td>
                    <div className="row">
                      <span className="ic-box ic-blue"><FileText size={18} /></span>
                      <div>
                        <div className="strong">{f.type}</div>
                        <div className="subtle">{f.period}</div>
                      </div>
                    </div>
                  </td>
                  <td><FilingBadge status={f.status} /></td>
                  <td>
                    <div>{date(f.dueDate)}</div>
                    {!done(f.status) && <div className="subtle">{relativeDays(f.dueDate)}</div>}
                  </td>
                  <td>{f.submittedDate ? date(f.submittedDate) : <span className="subtle">—</span>}</td>
                  <td className="num">{f.amount ? money(f.amount) : <span className="subtle">—</span>}</td>
                  <td>{t && <div className="row" style={{ gap: 8 }}><Avatar name={t.name} color={t.color} size="sm" /> {t.name}</div>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!rows.length && <Empty>No filings here.</Empty>}
      </div>
    </>
  );
}
