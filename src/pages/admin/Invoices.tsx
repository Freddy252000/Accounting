import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { TODAY } from '../../data/mock';
import type { InvoiceStatus } from '../../types';
import { date, money } from '../../lib/format';
import { Chips, Empty, InvoiceBadge, Modal, PageHead, StatCard, useToast } from '../../components/ui';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

const filters = ['All', 'Due', 'Overdue', 'Paid', 'Draft'] as const;

export default function AdminInvoices() {
  const { invoices, clients, setInvoiceStatus, addInvoice } = useData();
  const [f, setF] = useState<(typeof filters)[number]>('All');
  const [creating, setCreating] = useState(false);
  const [toast, show] = useToast();
  const rows = invoices.filter((i) => f === 'All' || i.status === f).sort((a, b) => b.issued.localeCompare(a.issued));
  const sum = (s: InvoiceStatus) => invoices.filter((i) => i.status === s).reduce((t, i) => t + i.amount, 0);

  return (
    <>
      <PageHead title="Invoices" subtitle="Billing across all clients." actions={<button className="btn btn-green" onClick={() => setCreating(true)}><Plus size={16} /> New invoice</button>} />
      <div className="grid g-3" style={{ marginBottom: 20 }}>
        <StatCard label="Collected" value={money(sum('Paid'))} icon={<CheckCircle2 size={20} />} tone="green" />
        <StatCard label="Awaiting payment" value={money(sum('Due'))} icon={<Clock size={20} />} tone="blue" />
        <StatCard label="Overdue" value={money(sum('Overdue'))} icon={<AlertTriangle size={20} />} tone="red" />
      </div>
      <div className="card">
        <div className="card-head" style={{ paddingBottom: 16 }}><Chips options={filters} value={f} onChange={setF} /></div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Invoice</th><th>Client</th><th>Description</th><th>Issued</th><th>Due</th><th>Status</th><th className="num">Amount</th><th /></tr></thead>
            <tbody>
              {rows.map((i) => {
                const c = clients.find((x) => x.id === i.clientId);
                return (
                  <tr key={i.id}>
                    <td className="strong">{i.number}</td>
                    <td><Link className="link" to={`/admin/clients/${i.clientId}`}>{c?.company ?? c?.name}</Link></td>
                    <td>{i.description}</td>
                    <td>{date(i.issued)}</td>
                    <td>{date(i.due)}</td>
                    <td><InvoiceBadge status={i.status} /></td>
                    <td className="num">{money(i.amount)}</td>
                    <td>
                      {i.status === 'Draft' ? (
                        <button className="btn btn-outline btn-sm" onClick={() => { setInvoiceStatus(i.id, 'Due'); show(`${i.number} sent`); }}>Send</button>
                      ) : i.status !== 'Paid' ? (
                        <button className="btn btn-outline btn-sm" onClick={() => { setInvoiceStatus(i.id, 'Paid'); show(`${i.number} marked paid`); }}>Mark paid</button>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!rows.length && <Empty>No invoices.</Empty>}
        </div>
      </div>

      {creating && (
        <NewInvoice
          onClose={() => setCreating(false)}
          onSave={(inv) => {
            addInvoice(inv);
            setCreating(false);
            show('Draft invoice created');
          }}
        />
      )}
      {toast}
    </>
  );
}

function NewInvoice({ onClose, onSave }: { onClose: () => void; onSave: (i: { clientId: string; issued: string; due: string; amount: number; status: InvoiceStatus; description: string }) => void }) {
  const { clients } = useData();
  const [clientId, setClientId] = useState(clients[0].id);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [due, setDue] = useState('2026-12-07');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({ clientId, description, amount: Number(amount), due, issued: TODAY, status: 'Draft' });
  };
  return (
    <Modal title="New invoice" onClose={onClose}>
      <form className="stack" onSubmit={submit}>
        <div className="field"><label>Client</label>
          <select className="select" value={clientId} onChange={(e) => setClientId(e.target.value)}>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.company ?? c.name}</option>)}
          </select>
        </div>
        <div className="field"><label>Description</label><input className="input" required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Tax investigation support" /></div>
        <div className="grid g-2" style={{ gap: 14 }}>
          <div className="field"><label>Amount (£, ex VAT)</label><input className="input" type="number" min={1} step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
          <div className="field"><label>Due date</label><input className="input" type="date" required value={due} onChange={(e) => setDue(e.target.value)} /></div>
        </div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-green">Create draft</button>
        </div>
      </form>
    </Modal>
  );
}
