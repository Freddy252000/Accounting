import { useState } from 'react';
import { Download, FileText, Lock } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { CURRENT_CLIENT_ID } from '../../data/mock';
import { dateTime, fileSize } from '../../lib/format';
import { Badge, Card, Dropzone, Empty, PageHead, SearchInput, useToast } from '../../components/ui';

export default function PortalDocuments() {
  const { documents, addDocuments, clients } = useData();
  const me = clients.find((c) => c.id === CURRENT_CLIENT_ID)!;
  const [q, setQ] = useState('');
  const [toast, show] = useToast();
  const rows = documents.filter((d) => d.clientId === me.id && d.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHead title="Documents" subtitle="Upload receipts, invoices and statements. Files are encrypted and stored in the UK." />
      <div className="grid g-main">
        <div className="card">
          <div className="card-head">
            <h3>Your files</h3>
            <SearchInput value={q} onChange={setQ} placeholder="Search files…" />
          </div>
          <div className="table-wrap" style={{ marginTop: 16 }}>
            <table className="table">
              <thead>
                <tr><th>Name</th><th>Category</th><th>Uploaded</th><th>Status</th><th /></tr>
              </thead>
              <tbody>
                {rows.map((d) => (
                  <tr key={d.id}>
                    <td>
                      <div className="row">
                        <span className="ic-box ic-blue"><FileText size={18} /></span>
                        <div>
                          <div className="strong">{d.name}</div>
                          <div className="subtle">{fileSize(d.size)} · {d.uploadedBy}</div>
                        </div>
                      </div>
                    </td>
                    <td>{d.category}</td>
                    <td className="subtle">{dateTime(d.uploadedAt)}</td>
                    <td><Badge tone={d.status === 'Reviewed' ? 'green' : d.status === 'Rejected' ? 'red' : 'amber'}>{d.status}</Badge></td>
                    <td><button className="icon-btn" aria-label="Download" onClick={() => show('Downloads are disabled in the demo')}><Download size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!rows.length && <Empty>No files found.</Empty>}
          </div>
        </div>
        <div className="stack" style={{ gap: 20 }}>
          <Card title="Secure upload">
            <Dropzone
              onFiles={(files) => {
                addDocuments(me.id, files.map((f) => ({ name: f.name, size: f.size })), me.name);
                show(`${files.length} file${files.length > 1 ? 's' : ''} uploaded`);
              }}
            />
          </Card>
          <div className="card card-pad row" style={{ alignItems: 'flex-start' }}>
            <Lock size={20} style={{ flexShrink: 0, color: 'var(--accent)' }} />
            <p className="muted" style={{ fontSize: 13 }}>
              In this demo, files stay in your browser memory only — nothing is uploaded to a server.
            </p>
          </div>
        </div>
      </div>
      {toast}
    </>
  );
}
