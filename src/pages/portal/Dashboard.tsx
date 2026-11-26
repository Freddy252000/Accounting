import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, ChevronRight, FileText, PoundSterling, Activity as ActivityIcon, UploadCloud, Calculator } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { CURRENT_CLIENT_ID, activity, deadlines, selfAssessment, vatDraft } from '../../data/mock';
import { date, dateTime, daysUntil, money, relativeDays } from '../../lib/format';
import { Badge, Card, Dropzone, FilingBadge, PriorityBadge, Progress, StatCard, useToast } from '../../components/ui';
import { VatSummary } from '../../components/VatSummary';

/** Completed steps count fully; the current step counts as done once started (matches the 75% in the design). */
const saProgress = () => {
  const s = selfAssessment.steps;
  const done = s.filter((x) => x.status === 'done').length + (s.some((x) => x.status === 'current') ? 1 : 0);
  return Math.round((done / s.length) * 100);
};

export default function PortalDashboard() {
  const { clients, filings, invoices, addDocuments, setFilingStatus } = useData();
  const [toast, showToast] = useToast();
  const me = clients.find((c) => c.id === CURRENT_CLIENT_ID)!;
  const mine = filings.filter((f) => f.clientId === me.id);
  const open = mine.filter((f) => !['Submitted', 'Accepted'].includes(f.status)).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const filedRecently = mine.filter((f) => f.submittedDate && daysUntil(f.submittedDate) > -90);
  const myDeadlines = deadlines.filter((d) => d.clientId === me.id).slice(0, 4);
  const balance = invoices.filter((i) => i.clientId === me.id && (i.status === 'Due' || i.status === 'Overdue')).reduce((s, i) => s + i.amount, 0);
  const vatFiling = mine.find((f) => f.id === vatDraft.filingId)!;
  const vatApproved = vatFiling.status === 'Submitted' || vatFiling.status === 'Accepted';
  const vatDays = daysUntil(vatFiling.dueDate);
  const progress = saProgress();

  return (
    <div className="stack" style={{ gap: 24 }}>
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>Good morning, {me.name.split(' ')[0]}</h1>
          <p>Here’s your ClearLedger UK overview for {me.company}.</p>
        </div>
        <Badge tone={open.some((f) => f.status === 'Awaiting Client') ? 'purple' : 'green'}>
          {open.some((f) => f.status === 'Awaiting Client') ? 'Action needed from you' : 'Up to date'}
        </Badge>
      </div>

      <div className="grid g-4">
        <StatCard label="Self Assessment 2025/26" value={`${progress}%`} icon={<Calculator size={20} />} tone="green" hint="In progress" />
        <StatCard
          label="Next VAT deadline"
          value={date(vatFiling.dueDate, { day: '2-digit', month: 'short', year: 'numeric' })}
          icon={<CalendarDays size={20} />}
          tone={vatDays <= 14 ? 'red' : 'amber'}
          hint={<span style={{ color: vatApproved ? undefined : 'var(--red-600)' }}>{vatApproved ? 'Submitted' : relativeDays(vatFiling.dueDate)}</span>}
        />
        <StatCard label="Recent filings" value={`${filedRecently.length} filed`} icon={<CheckCircle2 size={20} />} tone="blue" hint="Last 90 days, all on time" />
        <StatCard label="Account balance" value={money(balance)} icon={<PoundSterling size={20} />} tone="purple" hint={balance ? 'Payment due' : 'No outstanding balance'} />
      </div>

      <div className="grid g-2">
        <Card
          title="Tax form status"
          action={<Badge tone="green">{open.length} open</Badge>}
          footer={<Link to="/portal/filings" className="link">View all filings <ArrowRight size={15} /></Link>}
        >
          {open.slice(0, 4).map((f) => (
            <Link to="/portal/filings" className="list-item" key={f.id}>
              <span className="ic-box ic-blue"><FileText size={18} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="strong">{f.type}</div>
                <div className="subtle">{f.period}</div>
              </div>
              <FilingBadge status={f.status} />
              <span className="subtle" style={{ minWidth: 86, textAlign: 'right' }}>Due {date(f.dueDate, { day: 'numeric', month: 'short' })}</span>
              <ChevronRight size={16} className="muted" />
            </Link>
          ))}
        </Card>

        <Card
          title="HMRC deadlines"
          icon={<CalendarDays size={18} style={{ color: 'var(--amber-600)' }} />}
          footer={<Link to="/portal/deadlines" className="link">View all deadlines <ArrowRight size={15} /></Link>}
        >
          {myDeadlines.map((d) => (
            <div className="list-item" key={d.id}>
              <span className="ic-box ic-amber"><CalendarDays size={18} /></span>
              <div style={{ flex: 1 }}>
                <div className="strong">{d.title}</div>
                <div className="subtle">{date(d.date)} · {relativeDays(d.date)}</div>
              </div>
              <PriorityBadge p={d.priority} />
            </div>
          ))}
        </Card>
      </div>

      <div className="grid g-main">
        <Card
          title="VAT return preview"
          action={<Badge tone={vatApproved ? 'green' : 'blue'}>{vatApproved ? 'Approved' : 'Draft'}</Badge>}
          footer={
            <div className="between wrap">
              <span className="subtle">{vatDraft.period} · Changes are not submitted until you approve.</span>
              <div className="row">
                <Link to="/portal/vat" className="btn btn-outline btn-sm">Review full return</Link>
                <button
                  className="btn btn-green btn-sm"
                  disabled={vatApproved}
                  onClick={() => {
                    setFilingStatus(vatFiling.id, 'Submitted');
                    showToast('VAT return approved and sent to HMRC (demo)');
                  }}
                >
                  {vatApproved ? 'Submitted' : 'Approve & submit'}
                </button>
              </div>
            </div>
          }
        >
          <VatSummary />
        </Card>

        <div className="stack" style={{ gap: 20 }}>
          <Card title="Self Assessment progress" action={<Badge tone="amber">In progress</Badge>}>
            <div className="stack" style={{ gap: 12 }}>
              <div className="between"><span className="muted">Overall</span><strong>{progress}%</strong></div>
              <Progress value={progress} />
              <p className="subtle">Next: review your allowable deductions and reliefs.</p>
              <Link to="/portal/self-assessment" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                Continue <ArrowRight size={14} />
              </Link>
            </div>
          </Card>
          <Card title="Secure document upload" icon={<UploadCloud size={18} style={{ color: 'var(--accent)' }} />}>
            <Dropzone
              compact
              onFiles={(files) => {
                addDocuments(me.id, files.map((f) => ({ name: f.name, size: f.size })), me.name);
                showToast(`${files.length} file${files.length > 1 ? 's' : ''} uploaded securely`);
              }}
            />
          </Card>
        </div>
      </div>

      <Card title="Recent activity" icon={<ActivityIcon size={18} style={{ color: 'var(--accent)' }} />}>
        {activity
          .filter((a) => a.clientId === me.id)
          .map((a) => (
            <div className="list-item" key={a.id}>
              <span className={`ic-box ${a.kind === 'upload' ? 'ic-amber' : 'ic-green'}`}>
                {a.kind === 'upload' ? <UploadCloud size={18} /> : <CheckCircle2 size={18} />}
              </span>
              <div style={{ flex: 1 }}>
                <div className="strong">{a.text}</div>
                <div className="subtle">By {a.by}</div>
              </div>
              <span className="subtle">{dateTime(a.at)}</span>
            </div>
          ))}
      </Card>
      {toast}
    </div>
  );
}
