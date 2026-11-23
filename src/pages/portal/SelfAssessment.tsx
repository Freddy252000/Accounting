import { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { selfAssessment } from '../../data/mock';
import { money } from '../../lib/format';
import { Badge, Card, PageHead, useToast } from '../../components/ui';

/** Rough 2025/26 estimate for an England taxpayer — illustrative only. */
function estimate(salary: number, dividends: number, savings: number, pension: number, giftAid: number) {
  const pa = 12570;
  const basicBand = 37700 + pension + giftAid; // relief at source extends the basic band
  const nonDiv = salary + savings;
  const taxableNonDiv = Math.max(0, nonDiv - pa);
  const unusedPa = Math.max(0, pa - nonDiv);
  const savingsAllowance = 500;
  const divAllowance = 500;
  const taxableSavings = Math.max(0, Math.min(savings, taxableNonDiv) - savingsAllowance);
  const taxableDivs = Math.max(0, dividends - unusedPa);
  let bandLeft = basicBand - (taxableNonDiv);
  const savingsTax = taxableSavings * 0.2;
  const divsAfterAllowance = Math.max(0, taxableDivs - divAllowance);
  bandLeft -= divAllowance;
  const basicDivs = Math.max(0, Math.min(divsAfterAllowance, bandLeft));
  const higherDivs = divsAfterAllowance - basicDivs;
  const divTax = basicDivs * 0.0875 + higherDivs * 0.3375;
  return Math.round(savingsTax + divTax);
}

export default function SelfAssessmentPage() {
  const [step, setStep] = useState(2);
  const [deductions, setDeductions] = useState(selfAssessment.deductions);
  const [toast, show] = useToast();
  const inc = Object.fromEntries(selfAssessment.income.map((i, idx) => [idx, i.amount]));
  const pension = deductions[0].amount;
  const giftAid = deductions[1].amount;
  const tax = estimate(inc[0], inc[1], inc[2], pension, giftAid);
  const totalIncome = selfAssessment.income.reduce((s, i) => s + i.amount, 0);

  const steps = selfAssessment.steps.map((s, i) => ({ ...s, status: i < step ? 'done' : i === step ? 'current' : 'todo' }));

  return (
    <>
      <PageHead title={`Self Assessment ${selfAssessment.taxYear}`} subtitle="Deadline 31 January 2027 · prepared by Raj Patel" actions={<Badge tone="amber">In progress</Badge>} />

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <div className="stepper">
          {steps.map((s, i) => (
            <div key={s.title} className={`step ${s.status}`}>
              <span className="step-dot">{s.status === 'done' ? <Check size={18} /> : i + 1}</span>
              <span className="step-title">{s.title}</span>
              <span className="subtle" style={{ fontSize: 12 }}>{s.status === 'done' ? 'Completed' : s.status === 'current' ? 'In progress' : 'Pending'}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid g-main">
        <div className="stack" style={{ gap: 20 }}>
          <Card title="Income" action={<span className="subtle">Total {money(totalIncome)}</span>}>
            {selfAssessment.income.map((i) => (
              <div className="list-item" key={i.source}>
                <span style={{ flex: 1 }}>{i.source}</span>
                <strong className="tabular">{money(i.amount)}</strong>
              </div>
            ))}
          </Card>

          <Card title="Deductions & reliefs">
            {deductions.map((d, idx) => (
              <div className="list-item" key={d.item}>
                <input
                  type="checkbox"
                  checked={d.done}
                  onChange={() => setDeductions((xs) => xs.map((x, j) => (j === idx ? { ...x, done: !x.done } : x)))}
                  style={{ width: 18, height: 18, accentColor: '#16a34a' }}
                />
                <span style={{ flex: 1 }}>{d.item}</span>
                <input
                  className="input tabular"
                  style={{ width: 130, textAlign: 'right' }}
                  type="number"
                  min={0}
                  value={d.amount}
                  onChange={(e) => setDeductions((xs) => xs.map((x, j) => (j === idx ? { ...x, amount: Number(e.target.value) || 0 } : x)))}
                />
              </div>
            ))}
            <div className="row" style={{ justifyContent: 'flex-end', marginTop: 16 }}>
              <button className="btn btn-outline" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</button>
              <button
                className="btn btn-green"
                disabled={step >= 3}
                onClick={() => {
                  setStep((s) => Math.min(3, s + 1));
                  show(step === 2 ? 'Deductions saved — ready for review' : 'Saved');
                }}
              >
                {step >= 3 ? 'Sent for accountant review' : 'Save & continue'}
              </button>
            </div>
          </Card>
        </div>

        <div className="stack" style={{ gap: 20 }}>
          <Card title="Estimated tax bill">
            <div style={{ fontSize: 34, fontWeight: 800, color: 'var(--navy-800)' }} className="tabular">{money(tax)}</div>
            <p className="subtle" style={{ marginTop: 6 }}>Payable by 31 Jan 2027 (excludes PAYE already deducted from salary).</p>
            <div className="divider" style={{ margin: '16px 0' }} />
            <div className="stack" style={{ gap: 8 }}>
              <div className="between"><span className="muted">Total income</span><span className="tabular">{money(totalIncome)}</span></div>
              <div className="between"><span className="muted">Pension (gross)</span><span className="tabular">−{money(pension)}</span></div>
              <div className="between"><span className="muted">Gift Aid (gross)</span><span className="tabular">−{money(giftAid)}</span></div>
            </div>
          </Card>
          <div className="card card-pad row" style={{ alignItems: 'flex-start', background: 'var(--blue-50)', borderColor: '#c7d7fe' }}>
            <Info size={20} color="#1d4ed8" style={{ flexShrink: 0 }} />
            <p className="muted" style={{ fontSize: 13 }}>
              This is an illustrative estimate. Your accountant will confirm the final figure before anything is submitted to HMRC.
            </p>
          </div>
        </div>
      </div>
      {toast}
    </>
  );
}
