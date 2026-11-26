import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useData } from '../context/DataContext';
import { dateTime } from '../lib/format';
import { Avatar, Empty } from './ui';

/** Shared inbox used by both the client portal (one client) and the admin panel (all clients). */
export function MessageCenter({ clientId, as, author }: { clientId?: string; as: 'client' | 'staff'; author: string }) {
  const { threads, messages, clients, sendMessage, markThreadRead } = useData();
  const visible = threads.filter((t) => !clientId || t.clientId === clientId);
  const [active, setActive] = useState(visible[0]?.id);
  const [text, setText] = useState('');
  const list = useRef<HTMLDivElement>(null);
  const thread = visible.find((t) => t.id === active);
  const msgs = messages.filter((m) => m.threadId === active);

  useEffect(() => {
    if (active && as === 'staff') markThreadRead(active);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  // Keep the newest message in view. Scroll only the message list (not the page), and use a block body:
  // an effect must not return a value, and Element.scrollIntoView() now returns a Promise in Chrome.
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs.length, active]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !active) return;
    sendMessage(active, as, author, text.trim());
    setText('');
  };

  return (
    <div className="card chat">
      <div className="thread-list">
        {visible.map((t) => {
          const last = messages.filter((m) => m.threadId === t.id).at(-1);
          const c = clients.find((x) => x.id === t.clientId);
          const unread = as === 'staff' ? t.unread : t.unread && last?.from === 'staff';
          return (
            <div key={t.id} className={`thread ${t.id === active ? 'active' : ''}`} onClick={() => setActive(t.id)}>
              <div className="between">
                <span className="strong" style={{ fontSize: 13 }}>{as === 'staff' ? c?.company ?? c?.name : last?.author}</span>
                {unread && <span className="badge badge-green" style={{ padding: '1px 7px' }}>New</span>}
              </div>
              <div style={{ fontWeight: 500, marginTop: 2 }}>{t.subject}</div>
              <div className="subtle" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{last?.body}</div>
            </div>
          );
        })}
        {!visible.length && <Empty>No conversations yet.</Empty>}
      </div>
      <div className="chat-pane">
        {thread ? (
          <>
            <div className="card-head" style={{ paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
              <h3>{thread.subject}</h3>
            </div>
            <div className="chat-msgs" ref={list}>
              {msgs.map((m) => {
                const mine = m.from === as;
                return (
                  <div key={m.id} className={`bubble ${mine ? 'mine' : ''}`}>
                    {!mine && (
                      <div className="row" style={{ gap: 8, marginBottom: 6 }}>
                        <Avatar name={m.author} size="sm" color={m.from === 'staff' ? 'var(--accent)' : '#0b2a5b'} />
                        <strong style={{ fontSize: 13 }}>{m.author}</strong>
                      </div>
                    )}
                    <div>{m.body}</div>
                    <div className="subtle" style={{ fontSize: 11, marginTop: 6 }}>{dateTime(m.sentAt)}</div>
                  </div>
                );
              })}
            </div>
            <form className="chat-input" onSubmit={submit}>
              <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message…" />
              <button className="btn btn-primary" disabled={!text.trim()}><Send size={16} /> Send</button>
            </form>
          </>
        ) : (
          <Empty>Select a conversation</Empty>
        )}
      </div>
    </div>
  );
}
