'use client';

import { useEffect, useState } from 'react';

type Entry = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

export default function GuestbookPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function loadEntries() {
    const res = await fetch('/api/entries');
    const data = await res.json();
    setEntries(data.entries || []);
  }

  useEffect(() => {
    loadEntries();
  }, []);

  async function submitEntry() {
    setStatus('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message })
      });
      const data = await res.json();
      if (data.error) {
        setStatus(data.error);
        return;
      }
      setName('');
      setMessage('');
      await loadEntries();
    } catch {
      setStatus('送出失敗，請稍後再試');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main style={{ maxWidth: 480, margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: 20 }}>活動報名留言板（組合4：GitHub + Vercel + Supabase）</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="你的姓名"
        style={{ width: '100%', boxSizing: 'border-box', padding: 8, marginBottom: 8 }}
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="留言內容"
        rows={3}
        style={{ width: '100%', boxSizing: 'border-box', padding: 8, marginBottom: 8 }}
      />
      <button onClick={submitEntry} disabled={submitting}>送出</button>
      <div style={{ color: '#c00', fontSize: 13, minHeight: 18 }}>{status}</div>

      <h2 style={{ fontSize: 16 }}>留言列表</h2>
      {entries.length === 0 ? (
        <p>還沒有留言</p>
      ) : (
        entries.map((e) => (
          <div key={e.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
            <strong>{e.name}</strong>：{e.message}
            <div style={{ color: '#888', fontSize: 12 }}>{e.created_at}</div>
          </div>
        ))
      )}
    </main>
  );
}
