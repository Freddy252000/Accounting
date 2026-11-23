import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import * as mock from '../data/mock';
import type { Client, DocumentFile, Filing, FilingStatus, Invoice, InvoiceStatus, Message, Thread } from '../types';

/**
 * In-memory store seeded from mock data. Every mutation lives only for the
 * browser session, which is enough to demo the flows without a backend.
 * Swap these functions for API calls when a backend exists.
 */
interface DataState {
  clients: Client[];
  filings: Filing[];
  documents: DocumentFile[];
  invoices: Invoice[];
  threads: Thread[];
  messages: Message[];
  addClient: (c: Omit<Client, 'id'>) => Client;
  updateClient: (id: string, patch: Partial<Client>) => void;
  setFilingStatus: (id: string, status: FilingStatus) => void;
  assignFiling: (id: string, assignee: string) => void;
  addDocuments: (clientId: string, files: { name: string; size: number }[], by: string) => void;
  setDocumentStatus: (id: string, status: DocumentFile['status']) => void;
  setInvoiceStatus: (id: string, status: InvoiceStatus) => void;
  addInvoice: (inv: Omit<Invoice, 'id' | 'number'>) => void;
  sendMessage: (threadId: string, from: Message['from'], author: string, body: string) => void;
  markThreadRead: (threadId: string) => void;
}

const DataContext = createContext<DataState | null>(null);

const nowIso = () => `${mock.TODAY}T${new Date().toTimeString().slice(0, 8)}`;
const uid = (p: string) => `${p}${Math.random().toString(36).slice(2, 9)}`;

export function DataProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState(mock.clients);
  const [filings, setFilings] = useState(mock.filings);
  const [documents, setDocuments] = useState(mock.documents);
  const [invoices, setInvoices] = useState(mock.invoices);
  const [threads, setThreads] = useState(mock.threads);
  const [messages, setMessages] = useState(mock.messages);

  const value = useMemo<DataState>(
    () => ({
      clients,
      filings,
      documents,
      invoices,
      threads,
      messages,
      addClient: (c) => {
        const client = { ...c, id: uid('c') };
        setClients((xs) => [client, ...xs]);
        return client;
      },
      updateClient: (id, patch) => setClients((xs) => xs.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      setFilingStatus: (id, status) =>
        setFilings((xs) =>
          xs.map((x) =>
            x.id === id
              ? { ...x, status, submittedDate: status === 'Submitted' || status === 'Accepted' ? x.submittedDate ?? mock.TODAY : x.submittedDate }
              : x,
          ),
        ),
      assignFiling: (id, assignee) => setFilings((xs) => xs.map((x) => (x.id === id ? { ...x, assignee } : x))),
      addDocuments: (clientId, files, by) =>
        setDocuments((xs) => [
          ...files.map((f) => ({
            id: uid('doc'),
            clientId,
            name: f.name,
            size: f.size,
            category: 'Other' as const,
            uploadedAt: nowIso(),
            uploadedBy: by,
            status: 'Pending Review' as const,
          })),
          ...xs,
        ]),
      setDocumentStatus: (id, status) => setDocuments((xs) => xs.map((x) => (x.id === id ? { ...x, status } : x))),
      setInvoiceStatus: (id, status) => setInvoices((xs) => xs.map((x) => (x.id === id ? { ...x, status } : x))),
      addInvoice: (i) =>
        setInvoices((xs) => {
          const next = Math.max(...xs.map((x) => Number(x.number.split('-')[1]))) + 1;
          return [{ ...i, id: uid('i'), number: `CL-${next}` }, ...xs];
        }),
      sendMessage: (threadId, from, author, body) => {
        setMessages((xs) => [...xs, { id: uid('m'), threadId, from, author, body, sentAt: nowIso() }]);
        if (from === 'client') setThreads((ts) => ts.map((t) => (t.id === threadId ? { ...t, unread: true } : t)));
      },
      markThreadRead: (threadId) => setThreads((ts) => ts.map((t) => (t.id === threadId ? { ...t, unread: false } : t))),
    }),
    [clients, filings, documents, invoices, threads, messages],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside <DataProvider>');
  return ctx;
}

export const teamById = (id: string) => mock.team.find((t) => t.id === id);
