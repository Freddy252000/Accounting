import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, FileText, Hash, Mail, MapPin, Phone } from 'lucide-react';
import { useData, teamById } from '../../context/DataContext';
import { team } from '../../data/mock';
import type { ClientStatus } from '../../types';
import { date, fileSize, money } from '../../lib/format';
import { Avatar, Badge, Card, Empty, FilingBadge, InvoiceBadge, useToast } from '../../components/ui';

export default function AdminClientDetail() {
  const { id } = useParams();
  const { clients, filings, documents, invoices, updateClient } = useData();
  const [toast, show] = useToast();
  const c = clients.find((x) => x.id === id);
  if (!c) return <Empty>Client not found. <Link className="link" to="/admin/clients">Back to clients</Link></Empty>;

  const cf = filings.filter((f) => f.clientId === c.id).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const cd = documents.filter((d) => d.clientId === c.id);
  const ci = invoices.filter((i) => i.clientId === c.id);
  const ltv = ci.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const m = teamById(c.manager);

  return (
    <>
      <Link to="/admin/clients" className="link" style={{ marginBottom: 16 }}><ArrowLeft size={15} /> All clients</Link>
      <div className="card card-pad between wrap" style={{ marginBottom: 20 }}>
        <div className="row">
          <Avatar name={c.name} />
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800 }}>{c.company ?? c.name}</h1>
            <div className="muted">{c.company ? `${c.name} · ` : ''}{c.type} · {c.plan} plan</div>
          </div>
        </div>
        <div className="row wrap">
          <select
            className="select"
            style={{ width: 160 }}
            value={c.status}
            onChange={(e) => {
              updateClient(c.id, { status: e.target.value as ClientStatus });
              show('Client status updated');
            }}
          >
            {['Active', 'Onboarding', 'Inactive'].map((s) => <option key={s}>{s}</option>)}
          </select>
          <select
            className="select"
            style={{ width: 190 }}
            value={c.manager}
            onChange={(e) => {
              updateClient(c.id, { manager: e.target.value });
              show('Account manager reassigned');
            }}
          >
            {team.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid g-main">
        <div className="stack" style={{ gap: 20 }}>
          <Card title="Filings" action={<Badge tone="blue">{cf.length}</Badge>}>
            {cf.map((f) => (
              <div className="list-item" key={f.id}>
                <span className="ic-box ic-blue"><FileText size={17} /></span>
                <div style={{ flex: 1 }}>
                  <div className="strong">{f.type}</div>
                  <div className="subtle">{f.period} · due {date(f.dueDate)}</div>
                </div>
                {f.amount && <span className="tabular muted">{money(f.amount)}</span>}
                <FilingBadge status={f.status} />
              </div>
            ))}
            {!cf.length && <Empty>No filings yet.</Empty>}
          </Card>
          <Card title="Documents">
            {cd.map((d) => (
              <div className="list-item" key={d.id}>
                <div style={{ flex: 1 }}>
                  <div className="strong">{d.name}</div>
                  <div className="subtle">{d.category} · {fileSize(d.size)} · {date(d.uploadedAt)}</div>
                </div>
                <Badge tone={d.status === 'Reviewed' ? 'green' : d.status === 'Rejected' ? 'red' : 'amber'}>{d.status}</Badge>
              </div>
            ))}
            {!cd.length && <Empty>No documents uploaded.</Empty>}
          </Card>
          <Card title="Invoices">
            {ci.map((i) => (
              <div className="list-item" key={i.id}>
                <div style={{ flex: 1 }}>
                  <div className="strong">{i.number} · {i.description}</div>
                  <div className="subtle">Due {date(i.due)}</div>
                </div>
                <span className="tabular">{money(i.amount)}</span>
                <InvoiceBadge status={i.status} />
              </div>
            ))}
            {!ci.length && <Empty>No invoices.</Empty>}
          </Card>
        </div>
        <div className="stack" style={{ gap: 20 }}>
          <Card title="Details">
            <div className="stack" style={{ gap: 12 }}>
              <div className="row"><Mail size={16} className="muted" /> {c.email}</div>
              <div className="row"><Phone size={16} className="muted" /> {c.phone || '—'}</div>
              <div className="row"><MapPin size={16} className="muted" /> {c.city || '—'}</div>
              <div className="row"><Hash size={16} className="muted" /> UTR {c.utr || '—'}</div>
              {c.vatNumber && <div className="row"><Hash size={16} className="muted" /> VAT {c.vatNumber}</div>}
              {c.companyNumber && <div className="row"><Building2 size={16} className="muted" /> Company no. {c.companyNumber}</div>}
            </div>
          </Card>
          <Card title="Account">
            <div className="stack" style={{ gap: 10 }}>
              <div className="between"><span className="muted">Client since</span><span>{date(c.joined)}</span></div>
              <div className="between"><span className="muted">Monthly fee</span><span>{money(c.monthlyFee)}</span></div>
              <div className="between"><span className="muted">Paid to date (shown)</span><span>{money(ltv)}</span></div>
              <div className="between"><span className="muted">Manager</span>{m && <span className="row" style={{ gap: 8 }}><Avatar name={m.name} color={m.color} size="sm" />{m.name}</span>}</div>
            </div>
          </Card>
        </div>
      </div>
      {toast}
    </>
  );
}
