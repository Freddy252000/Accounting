import { useState, type FormEvent } from 'react';
import { Card, PageHead, useToast } from '../../components/ui';
import { AppearanceCard } from '../../components/AppearanceCard';

export default function AdminSettings() {
  const [toast, show] = useToast();
  const [firm, setFirm] = useState({ name: 'ClearLedger UK Ltd', agentRef: 'A1B2C3', email: 'hello@clearledger.example', phone: '0800 246 1001' });
  const [rem, setRem] = useState({ d30: true, d14: true, d3: true, overdue: true });
  const save = (e: FormEvent) => {
    e.preventDefault();
    show('Settings saved');
  };
  return (
    <>
      <PageHead title="Settings" subtitle="Practice details and automation." />
      <div className="grid g-2">
        <Card title="Practice details">
          <form className="stack" onSubmit={save}>
            {(Object.keys(firm) as (keyof typeof firm)[]).map((k) => (
              <div className="field" key={k}>
                <label>{{ name: 'Firm name', agentRef: 'HMRC agent reference', email: 'Contact email', phone: 'Phone' }[k]}</label>
                <input className="input" value={firm[k]} onChange={(e) => setFirm({ ...firm, [k]: e.target.value })} />
              </div>
            ))}
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save</button>
          </form>
        </Card>
        <Card title="Automatic client reminders">
          {([
            ['d30', '30 days before each deadline'],
            ['d14', '14 days before each deadline'],
            ['d3', '3 days before each deadline'],
            ['overdue', 'Chase overdue invoices weekly'],
          ] as const).map(([k, label]) => (
            <label className="list-item" key={k} style={{ cursor: 'pointer' }}>
              <span style={{ flex: 1 }}>{label}</span>
              <input type="checkbox" checked={rem[k]} onChange={() => { setRem({ ...rem, [k]: !rem[k] }); show('Reminder preference updated'); }} style={{ width: 18, height: 18 }} />
            </label>
          ))}
        </Card>
      </div>
      <div style={{ marginTop: 20 }}>
        <AppearanceCard />
      </div>
      {toast}
    </>
  );
}
