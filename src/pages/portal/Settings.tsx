import { useState, type FormEvent } from 'react';
import { useData } from '../../context/DataContext';
import { CURRENT_CLIENT_ID } from '../../data/mock';
import { Card, PageHead, useToast } from '../../components/ui';
import { AppearanceCard } from '../../components/AppearanceCard';

export default function PortalSettings() {
  const { clients, updateClient } = useData();
  const me = clients.find((c) => c.id === CURRENT_CLIENT_ID)!;
  const [form, setForm] = useState({ name: me.name, email: me.email, phone: me.phone });
  const [prefs, setPrefs] = useState({ email: true, sms: false, weekly: true });
  const [toast, show] = useToast();

  const save = (e: FormEvent) => {
    e.preventDefault();
    updateClient(me.id, form);
    show('Profile updated');
  };

  return (
    <>
      <PageHead title="Settings" subtitle="Manage your profile and notification preferences." />
      <div className="grid g-2">
        <Card title="Profile">
          <form className="stack" onSubmit={save}>
            <div className="field"><label>Full name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field"><label>Email</label><input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="field"><label>Phone</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="grid g-2" style={{ gap: 16 }}>
              <div className="field"><label>UTR</label><input className="input" value={me.utr} disabled /></div>
              <div className="field"><label>Company number</label><input className="input" value={me.companyNumber ?? '—'} disabled /></div>
            </div>
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save changes</button>
          </form>
        </Card>
        <Card title="Notifications">
          {([
            ['email', 'Email reminders before HMRC deadlines'],
            ['sms', 'SMS reminders 3 days before deadlines'],
            ['weekly', 'Weekly summary email'],
          ] as const).map(([k, label]) => (
            <label className="list-item" key={k} style={{ cursor: 'pointer' }}>
              <span style={{ flex: 1 }}>{label}</span>
              <input type="checkbox" checked={prefs[k]} onChange={() => setPrefs({ ...prefs, [k]: !prefs[k] })} style={{ width: 18, height: 18 }} />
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
