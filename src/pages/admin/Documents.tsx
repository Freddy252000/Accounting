import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, FileText, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import type { DocumentFile } from '../../types';
import { dateTime, fileSize } from '../../lib/format';
import { Badge, Chips, Empty, PageHead, SearchInput, useToast } from '../../components/ui';

const filters = ['Pending Review', 'Reviewed', 'Rejected', 'All'] as const;

export default function AdminDocuments() {
  const { documents, clients, setDocumentStatus } = useData();
  const [f, setF] = useState<(typeof filters)[number]>('Pending Review');
  const [q, setQ] = useState('');
  const [toast, show] = useToast();
  const rows = documents.filter((d) => (f === 'All' || d.status === f) && d.name.toLowerCase().includes(q.toLowerCase()));
  const act = (d: DocumentFile, s: DocumentFile['status']) => {
    setDocumentStatus(d.id, s);
    show(`${d.name} marked ${s.toLowerCase()}`);
  };

  return (
    <>
      <PageHead title="Documents" subtitle="Review files uploaded by clients." />
      <div className="card">
        <div className="card-head wrap" style={{ paddingBottom: 16 }}>
          <Chips options={filters} value={f} onChange={setF} />
          <SearchInput value={q} onChange={setQ} placeholder="Search files…" />
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>File</th><th>Client</th><th>Category</th><th>Uploaded</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map((d) => {
                const c = clients.find((x) => x.id === d.clientId);
                return (
                  <tr key={d.id}>
                    <td>
                      <div className="row">
                        <span className="ic-box ic-blue"><FileText size={17} /></span>
                        <div><div className="strong">{d.name}</div><div className="subtle">{fileSize(d.size)}</div></div>
                      </div>
                    </td>
                    <td><Link className="link" to={`/admin/clients/${d.clientId}`}>{c?.company ?? c?.name}</Link></td>
                    <td>{d.category}</td>
                    <td className="subtle">{dateTime(d.uploadedAt)}<br />by {d.uploadedBy}</td>
                    <td><Badge tone={d.status === 'Reviewed' ? 'green' : d.status === 'Rejected' ? 'red' : 'amber'}>{d.status}</Badge></td>
                    <td>
                      <div className="row" style={{ gap: 6 }}>
                        <button className="btn btn-outline btn-sm" disabled={d.status === 'Reviewed'} onClick={() => act(d, 'Reviewed')}><Check size={14} /> Approve</button>
                        <button className="btn btn-ghost btn-sm" disabled={d.status === 'Rejected'} onClick={() => act(d, 'Rejected')}><X size={14} /> Reject</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!rows.length && <Empty>Nothing to review — inbox zero.</Empty>}
        </div>
      </div>
      {toast}
    </>
  );
}
