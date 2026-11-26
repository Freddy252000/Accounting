import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, Search, UploadCloud, X } from 'lucide-react';
import type { FilingStatus, InvoiceStatus, Priority } from '../types';
import { initials } from '../lib/format';

type Tone = 'green' | 'blue' | 'amber' | 'red' | 'gray' | 'purple';

export const Badge = ({ tone = 'gray', children }: { tone?: Tone; children: ReactNode }) => (
  <span className={`badge badge-${tone}`}>{children}</span>
);

const filingTone: Record<FilingStatus, Tone> = {
  'Not Started': 'gray',
  'In Progress': 'amber',
  'Awaiting Client': 'purple',
  'Due for Review': 'blue',
  Submitted: 'green',
  Accepted: 'green',
};
export const FilingBadge = ({ status }: { status: FilingStatus }) => <Badge tone={filingTone[status]}>{status}</Badge>;

const prioTone: Record<Priority, Tone> = { High: 'red', Medium: 'amber', Low: 'green' };
export const PriorityBadge = ({ p }: { p: Priority }) => <Badge tone={prioTone[p]}>{p} priority</Badge>;

const invTone: Record<InvoiceStatus, Tone> = { Paid: 'green', Due: 'blue', Overdue: 'red', Draft: 'gray' };
export const InvoiceBadge = ({ status }: { status: InvoiceStatus }) => <Badge tone={invTone[status]}>{status}</Badge>;

export function Card({ title, icon, action, children, footer, className = '' }: {
  title?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <div className="card-head">
          <h3>
            {icon}
            {title}
          </h3>
          {action}
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-foot">{footer}</div>}
    </section>
  );
}

export function StatCard({ label, value, icon, tone = 'blue', delta, hint }: {
  label: string;
  value: ReactNode;
  icon: ReactNode;
  tone?: 'blue' | 'green' | 'amber' | 'red' | 'purple';
  delta?: { value: string; up: boolean };
  hint?: ReactNode;
}) {
  return (
    <div className={`card stat stat-${tone}`}>
      <div className="between">
        <span className="muted" style={{ fontWeight: 600 }}>{label}</span>
        <span className={`ic-box ic-${tone}`}>{icon}</span>
      </div>
      <div className="value tabular">{value}</div>
      {(delta || hint) && (
        <div className="row" style={{ gap: 8 }}>
          {delta && <span className={`delta ${delta.up ? 'up' : 'down'}`}>{delta.up ? '▲' : '▼'} {delta.value}</span>}
          {hint && <span className="subtle">{hint}</span>}
        </div>
      )}
    </div>
  );
}

export function PageHead({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div className="row wrap">{actions}</div>}
    </div>
  );
}

export function Avatar({ name, color = '#0b2a5b', size }: { name: string; color?: string; size?: 'sm' }) {
  return (
    <span className={`avatar ${size === 'sm' ? 'avatar-sm' : ''}`} style={{ background: color }} title={name}>
      {initials(name)}
    </span>
  );
}

export function SearchInput({ value, onChange, placeholder = 'Search…' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="search" style={{ minWidth: 220 }}>
      <Search size={16} />
      <input className="input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

export function Chips<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="chips">
      {options.map((o) => (
        <button key={o} className={`chip ${o === value ? 'active' : ''}`} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function Modal({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <h3 style={{ fontSize: 17 }}>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

/** Lightweight toast hook: `const [toast, show] = useToast(); … {toast}` */
export function useToast(): [ReactNode, (msg: string) => void] {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number>();
  const show = (m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(null), 2600);
  };
  const node = msg ? (
    <div className="toast" role="status">
      <CheckCircle2 size={18} color="#4ade80" />
      {msg}
    </div>
  ) : null;
  return [node, show];
}

export function Dropzone({ onFiles, compact }: { onFiles: (files: File[]) => void; compact?: boolean }) {
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div
      className={`dropzone ${drag ? 'drag' : ''}`}
      style={compact ? { padding: 20 } : undefined}
      onClick={() => input.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        if (e.dataTransfer.files.length) onFiles(Array.from(e.dataTransfer.files));
      }}
    >
      <UploadCloud size={compact ? 28 : 36} style={{ color: 'var(--accent)' }} />
      <p className="strong" style={{ marginTop: 8 }}>Drag &amp; drop files here</p>
      <p className="subtle" style={{ margin: '4px 0 12px' }}>PDF, JPG, PNG, DOCX, XLSX · up to 25 MB</p>
      <button type="button" className="btn btn-outline btn-sm">Choose files</button>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files?.length) onFiles(Array.from(e.target.files));
          e.target.value = '';
        }}
      />
    </div>
  );
}

export const Progress = ({ value }: { value: number }) => (
  <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <span style={{ width: `${value}%` }} />
  </div>
);

export const Empty = ({ children }: { children: ReactNode }) => <div className="empty">{children}</div>;
