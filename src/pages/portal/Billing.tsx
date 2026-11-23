import { CreditCard, Download } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { CURRENT_CLIENT_ID, pricingPlans } from '../../data/mock';
import { date, money } from '../../lib/format';
import { Card, InvoiceBadge, PageHead, useToast } from '../../components/ui';

export default function PortalBilling() {
  const { invoices, clients } = useData();
  const [toast, show] = useToast();
  const me = clients.find((c) => c.id === CURRENT_CLIENT_ID)!;
  const plan = pricingPlans.find((p) => p.name === me.plan)!;
  const mine = invoices.filter((i) => i.clientId === me.id).sort((a, b) => b.issued.localeCompare(a.issued));
  const outstanding = mine.filter((i) => i.status === 'Due' || i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);

  return (
    <>
      <PageHead title="Billing" subtitle="Your plan, payment method and invoices." />
      <div className="grid g-3" style={{ marginBottom: 20 }}>
        <Card title="Current plan">
          <div style={{ fontSize: 24, fontWeight: 800 }}>{plan.name}</div>
          <div className="muted">{money(me.monthlyFee)} / month + VAT</div>
        </Card>
        <Card title="Outstanding balance">
          <div style={{ fontSize: 24, fontWeight: 800 }}>{money(outstanding)}</div>
          <div className="muted">{outstanding ? 'Payment due' : 'You’re all paid up'}</div>
        </Card>
        <Card title="Payment method">
          <div className="row"><CreditCard size={22} className="muted" /> <span className="strong">Direct Debit</span></div>
          <div className="muted">Collected on the 1st of each month</div>
        </Card>
      </div>
      <div className="card table-wrap">
        <table className="table">
          <thead><tr><th>Invoice</th><th>Description</th><th>Issued</th><th>Due</th><th>Status</th><th className="num">Amount</th><th /></tr></thead>
          <tbody>
            {mine.map((i) => (
              <tr key={i.id}>
                <td className="strong">{i.number}</td>
                <td>{i.description}</td>
                <td>{date(i.issued)}</td>
                <td>{date(i.due)}</td>
                <td><InvoiceBadge status={i.status} /></td>
                <td className="num">{money(i.amount)}</td>
                <td><button className="icon-btn" aria-label="Download PDF" onClick={() => show('PDF downloads are disabled in the demo')}><Download size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {toast}
    </>
  );
}
