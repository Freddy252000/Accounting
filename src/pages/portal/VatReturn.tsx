import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { vatDraft } from '../../data/mock';
import { date, money, relativeDays } from '../../lib/format';
import { Badge, Card, FilingBadge, Modal, PageHead, useToast } from '../../components/ui';
import { VatSummary } from '../../components/VatSummary';

export default function VatReturnPage() {
  const { filings, setFilingStatus } = useData();
  const [confirm, setConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [toast, show] = useToast();
  const filing = filings.find((f) => f.id === vatDraft.filingId)!;
  const submitted = filing.status === 'Submitted' || filing.status === 'Accepted';
  const history = filings.filter((f) => f.clientId === filing.clientId && f.type === 'VAT Return' && f.id !== filing.id);

  return (
    <>
      <PageHead
        title="VAT return"
        subtitle={`${vatDraft.period} · VAT reg. GB 123 4567 89 · Standard scheme`}
        actions={<FilingBadge status={filing.status} />}
      />

      {!submitted && (
        <div className="card card-pad row" style={{ marginBottom: 20, background: 'var(--amber-50)', borderColor: 'var(--amber-line)' }}>
          <AlertTriangle size={20} style={{ color: 'var(--amber-600)' }} />
          <span>
            <strong>Due {date(filing.dueDate)}</strong> ({relativeDays(filing.dueDate)}). Please review and approve so we can submit to HMRC.
          </span>
        </div>
      )}

      <div className="grid g-main">
        <Card
          title="9-box summary"
          action={<Badge tone={submitted ? 'green' : 'blue'}>{submitted ? 'Submitted' : 'Draft'}</Badge>}
          footer={
            <div className="between wrap">
              <span className="subtle">Prepared by Hannah Clarke on 21 Nov 2026</span>
              <div className="row">
                <button className="btn btn-outline" disabled={submitted} onClick={() => show('Your accountant has been asked to make changes')}>Request changes</button>
                <button className="btn btn-green" disabled={submitted} onClick={() => setConfirm(true)}>
                  {submitted ? <><CheckCircle2 size={16} /> Submitted</> : 'Approve & submit to HMRC'}
                </button>
              </div>
            </div>
          }
        >
          <VatSummary boxes={9} />
        </Card>

        <div className="stack" style={{ gap: 20 }}>
          <Card title="Amount to pay">
            <div style={{ fontSize: 34, fontWeight: 800, color: 'var(--heading)' }}>{money(filing.amount ?? 0)}</div>
            <p className="subtle" style={{ marginTop: 6 }}>Collected by Direct Debit 3 working days after the due date.</p>
          </Card>
          <Card title="Previous returns">
            {history.map((h) => (
              <div className="list-item" key={h.id}>
                <div style={{ flex: 1 }}>
                  <div className="strong">{h.period}</div>
                  <div className="subtle">{h.submittedDate ? `Submitted ${date(h.submittedDate)}` : `Due ${date(h.dueDate)}`}</div>
                </div>
                <span className="tabular">{h.amount ? money(h.amount) : '—'}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {confirm && (
        <Modal
          title="Submit VAT return to HMRC"
          onClose={() => setConfirm(false)}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setConfirm(false)}>Cancel</button>
              <button
                className="btn btn-green"
                disabled={!agreed}
                onClick={() => {
                  setFilingStatus(filing.id, 'Submitted');
                  setConfirm(false);
                  show('VAT return submitted to HMRC (demo)');
                }}
              >
                Submit return
              </button>
            </>
          }
        >
          <p>You are about to approve a net VAT payment of <strong>{money(filing.amount ?? 0)}</strong> for {vatDraft.period.toLowerCase()}.</p>
          <label className="row" style={{ marginTop: 18, alignItems: 'flex-start' }}>
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: 3 }} />
            <span className="muted">
              When you submit this VAT information you are making a legal declaration that the information is true and complete. A false declaration can result in prosecution.
            </span>
          </label>
        </Modal>
      )}
      {toast}
    </>
  );
}
