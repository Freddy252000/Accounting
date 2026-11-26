import { Link } from 'react-router-dom';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AlertTriangle, ArrowRight, CalendarDays, CheckCircle2, FileCheck2, PoundSterling, UploadCloud, Users, CreditCard, MessageSquare } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { activity, deadlines, revenueByMonth, team } from '../../data/mock';
import type { FilingStatus } from '../../types';
import { date, dateTime, daysUntil, money } from '../../lib/format';
import { Avatar, Card, PageHead, PriorityBadge, Progress, StatCard } from '../../components/ui';

const statusOrder: FilingStatus[] = ['Not Started', 'In Progress', 'Awaiting Client', 'Due for Review', 'Submitted', 'Accepted'];
const statusColor: Record<FilingStatus, string> = {
  'Not Started': '#94a3b8',
  'In Progress': '#d97706',
  'Awaiting Client': '#7c3aed',
  'Due for Review': '#2563eb',
  Submitted: '#22c55e',
  Accepted: '#15803d',
};

const activityIcon = { submit: CheckCircle2, upload: UploadCloud, payment: CreditCard, message: MessageSquare, review: FileCheck2 };

export default function AdminDashboard() {
  const { clients, filings, invoices } = useData();
  const { colors: c } = useTheme();
  const tooltipStyle = { borderRadius: 12, border: `1px solid ${c.border}`, background: c.surface, color: c.heading, boxShadow: '0 12px 30px -12px rgba(0,0,0,.35)' };
  const active = clients.filter((c) => c.status !== 'Inactive');
  const mrr = active.reduce((s, c) => s + c.monthlyFee, 0);
  const overdue = invoices.filter((i) => i.status === 'Overdue');
  const openFilings = filings.filter((f) => f.status !== 'Submitted' && f.status !== 'Accepted');
  const dueSoon = openFilings.filter((f) => daysUntil(f.dueDate) <= 14);
  const byStatus = statusOrder.map((s) => ({ status: s, count: filings.filter((f) => f.status === s).length }));
  const upcoming = [...deadlines].filter((d) => daysUntil(d.date) >= 0).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  const clientName = (id: string) => {
    const c = clients.find((x) => x.id === id);
    return c?.company ?? c?.name ?? '—';
  };

  return (
    <>
      <PageHead title="Practice overview" subtitle={`Monday, ${date('2026-11-23', { day: 'numeric', month: 'long', year: 'numeric' })}`} actions={<Link to="/admin/clients?new=1" className="btn btn-green"><Users size={16} /> Add client</Link>} />

      <div className="grid g-4" style={{ marginBottom: 20 }}>
        <StatCard label="Active clients" value={active.length} icon={<Users size={20} />} tone="blue" delta={{ value: '3 this month', up: true }} />
        <StatCard label="Monthly recurring revenue" value={money(mrr, true)} icon={<PoundSterling size={20} />} tone="green" delta={{ value: '4.3% vs Oct', up: true }} />
        <StatCard label="Open filings" value={openFilings.length} icon={<FileCheck2 size={20} />} tone="amber" hint={`${dueSoon.length} due within 14 days`} />
        <StatCard label="Overdue invoices" value={money(overdue.reduce((s, i) => s + i.amount, 0))} icon={<AlertTriangle size={20} />} tone="red" hint={`${overdue.length} invoices`} />
      </div>

      <div className="grid g-main" style={{ marginBottom: 20 }}>
        <Card title="Revenue vs expenses" action={<span className="subtle">Last 12 months</span>}>
          <div style={{ height: 280 }}>
            <ResponsiveContainer>
              <AreaChart data={revenueByMonth} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={c.accent} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={c.accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={c.border} vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: c.text3, fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: c.text3, fontSize: 12 }} tickFormatter={(v) => `£${v / 1000}k`} />
                <Tooltip formatter={(v: number) => money(v, true)} contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke={c.accent} strokeWidth={2.5} fill="url(#rev)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke={c.text2} strokeWidth={2} fill="transparent" strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Filings pipeline" footer={<Link to="/admin/filings" className="link">Manage filings <ArrowRight size={15} /></Link>}>
          <div style={{ height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={byStatus} layout="vertical" margin={{ top: 0, right: 16, left: 10, bottom: 0 }}>
                <XAxis type="number" hide allowDecimals={false} />
                <YAxis type="category" dataKey="status" width={110} tickLine={false} axisLine={false} tick={{ fill: c.text2, fontSize: 12 }} />
                <Tooltip cursor={{ fill: c.surface2 }} contentStyle={tooltipStyle} />
                <Bar dataKey="count" name="Filings" radius={[0, 6, 6, 0]} barSize={18}>
                  {byStatus.map((s) => <Cell key={s.status} fill={statusColor[s.status]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid g-3">
        <Card title="Upcoming deadlines" icon={<CalendarDays size={18} style={{ color: 'var(--amber-600)' }} />} footer={<Link to="/admin/deadlines" className="link">All deadlines <ArrowRight size={15} /></Link>}>
          {upcoming.map((d) => (
            <div className="list-item" key={d.id}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="strong" style={{ fontSize: 13 }}>{d.title}</div>
                <div className="subtle">{clientName(d.clientId)} · {date(d.date, { day: 'numeric', month: 'short' })}</div>
              </div>
              <PriorityBadge p={d.priority} />
            </div>
          ))}
        </Card>

        <Card title="Team workload" footer={<Link to="/admin/team" className="link">View team <ArrowRight size={15} /></Link>}>
          {team.map((t) => {
            const n = openFilings.filter((f) => f.assignee === t.id).length;
            const clientsManaged = clients.filter((c) => c.manager === t.id).length;
            return (
              <div className="list-item" key={t.id} style={{ alignItems: 'flex-start' }}>
                <Avatar name={t.name} color={t.color} size="sm" />
                <div style={{ flex: 1 }}>
                  <div className="between"><span className="strong" style={{ fontSize: 13 }}>{t.name}</span><span className="subtle">{n} open filings</span></div>
                  <div style={{ marginTop: 6 }}><Progress value={Math.min(100, (n / 6) * 100)} /></div>
                  <div className="subtle" style={{ fontSize: 12, marginTop: 4 }}>{clientsManaged} clients managed</div>
                </div>
              </div>
            );
          })}
        </Card>

        <Card title="Recent activity">
          {activity.slice(0, 6).map((a) => {
            const I = activityIcon[a.kind];
            return (
              <div className="list-item" key={a.id}>
                <span className={`ic-box ${a.kind === 'upload' ? 'ic-amber' : a.kind === 'payment' ? 'ic-purple' : 'ic-green'}`}><I size={17} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.text}</div>
                  <div className="subtle">{clientName(a.clientId)} · {dateTime(a.at)}</div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </>
  );
}
