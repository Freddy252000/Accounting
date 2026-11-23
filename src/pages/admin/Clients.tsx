import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useData, teamById } from '../../context/DataContext';
import { team } from '../../data/mock';
import type { Client, ClientStatus, ClientType, Plan } from '../../types';
import { date, money } from '../../lib/format';
import { Avatar, Badge, Chips, Empty, Modal, PageHead, SearchInput, useToast } from '../../components/ui';

const statuses = ['All', 'Active', 'Onboarding', 'Inactive'] as const;
const types: ClientType[] = ['Sole Trader', 'Limited Company', 'Landlord', 'Partnership', 'Individual'];
const plans: Plan[] = ['Starter', 'Essentials', 'Business', 'Enterprise'];
const fees: Record<Plan, number> = { Starter: 25, Essentials: 45, Business: 185, Enterprise: 420 };
const statusTone = (s: ClientStatus) => (s === 'Active' ? 'green' : s === 'Onboarding' ? 'blue' : 'gray');

export default function AdminClients() {
  const { clients, filings, addClient } = useData();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [status, setStatus] = useState<(typeof statuses)[number]>('All');
  const [adding, setAdding] = useState(params.get('new') === '1');
  const [toast, show] = useToast();
  const navigate = useNavigate();

  useEffect(() => setQ(params.get('q') ?? ''), [params]);

  const rows = useMemo(() => {
    const s = q.toLowerCase();
    return clients.filter(
      (c) =>
        (status === 'All' || c.status === status) &&
        [c.name, c.company, c.email, c.utr, c.city].some((v) => v?.toLowerCase().includes(s)),
    );
  }, [clients, q, status]);

  return (
    <>
      <PageHead
        title="Clients"
        subtitle={`${clients.length} clients · ${clients.filter((c) => c.status === 'Active').length} active`}
        actions={<button className="btn btn-green" onClick={() => setAdding(true)}><Plus size={16} /> Add client</button>}
      />
      <div className="card">
        <div className="card-head wrap" style={{ paddingBottom: 16 }}>
          <Chips options={statuses} value={status} onChange={setStatus} />
          <SearchInput value={q} onChange={setQ} placeholder="Search name, company, UTR…" />
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Client</th><th>Type</th><th>Plan</th><th>Manager</th><th>Open filings</th><th>Joined</th><th>Status</th><th className="num">Fee / mo</th></tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const m = teamById(c.manager);
                const open = filings.filter((f) => f.clientId === c.id && f.status !== 'Submitted' && f.status !== 'Accepted').length;
                return (
                  <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/admin/clients/${c.id}`)}>
                    <td>
                      <div className="row">
                        <Avatar name={c.name} />
                        <div>
                          <Link to={`/admin/clients/${c.id}`} className="strong">{c.company ?? c.name}</Link>
                          <div className="subtle">{c.company ? c.name : c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{c.type}</td>
                    <td>{c.plan}</td>
                    <td>{m && <div className="row" style={{ gap: 8 }}><Avatar name={m.name} color={m.color} size="sm" />{m.name.split(' ')[0]}</div>}</td>
                    <td>{open ? <Badge tone="amber">{open} open</Badge> : <span className="subtle">None</span>}</td>
                    <td className="subtle">{date(c.joined)}</td>
                    <td><Badge tone={statusTone(c.status)}>{c.status}</Badge></td>
                    <td className="num">{money(c.monthlyFee)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!rows.length && <Empty>No clients match your filters.</Empty>}
        </div>
      </div>

      {adding && (
        <AddClientModal
          onClose={() => {
            setAdding(false);
            if (params.get('new')) setParams({});
          }}
          onSave={(c) => {
            const created = addClient(c);
            setAdding(false);
            show(`${created.company ?? created.name} added`);
          }}
        />
      )}
      {toast}
    </>
  );
}

function AddClientModal({ onClose, onSave }: { onClose: () => void; onSave: (c: Omit<Client, 'id'>) => void }) {
  const [f, setF] = useState({ name: '', company: '', email: '', phone: '', utr: '', type: 'Sole Trader' as ClientType, plan: 'Essentials' as Plan, manager: 't2', city: '' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      ...f,
      company: f.company || undefined,
      status: 'Onboarding',
      joined: '2026-11-23',
      monthlyFee: fees[f.plan],
    });
  };
  return (
    <Modal title="Add a new client" onClose={onClose}>
      <form className="stack" onSubmit={submit}>
        <div className="grid g-2" style={{ gap: 14 }}>
          <div className="field"><label>Full name *</label><input className="input" required value={f.name} onChange={set('name')} /></div>
          <div className="field"><label>Company</label><input className="input" value={f.company} onChange={set('company')} /></div>
          <div className="field"><label>Email *</label><input className="input" type="email" required value={f.email} onChange={set('email')} /></div>
          <div className="field"><label>Phone</label><input className="input" value={f.phone} onChange={set('phone')} /></div>
          <div className="field"><label>UTR</label><input className="input" placeholder="12345 67890" value={f.utr} onChange={set('utr')} /></div>
          <div className="field"><label>City</label><input className="input" value={f.city} onChange={set('city')} /></div>
          <div className="field"><label>Client type</label><select className="select" value={f.type} onChange={set('type')}>{types.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div className="field"><label>Plan</label><select className="select" value={f.plan} onChange={set('plan')}>{plans.map((p) => <option key={p}>{p}</option>)}</select></div>
          <div className="field"><label>Account manager</label><select className="select" value={f.manager} onChange={set('manager')}>{team.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
        </div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-green">Create client</button>
        </div>
      </form>
    </Modal>
  );
}
