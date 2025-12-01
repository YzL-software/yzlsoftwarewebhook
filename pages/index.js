import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <main style={{ fontFamily: 'Inter, system-ui, Arial', padding: 24, maxWidth: 980, margin: 'auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Webhook Panel</h1>
        <div style={{ fontSize: 14, opacity: 0.7 }}>Simple Vercel-friendly demo</div>
      </header>

      <section>
        <p style={{ marginTop: 0 }}>Bu sayfa /api/data'dan gelen webhookları listeler. Yeni webhook geldiğinde otomatik güncellenir.</p>

        {loading ? <p>Yükleniyor…</p> : null}

        <div style={{ display: 'grid', gap: 12 }}>
          {data.length === 0 && !loading ? <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>Henüz webhook yok.</div> : null}
          {data.map(item => (
            <article key={item.id} style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: '#666' }}>{new Date(item.time).toLocaleString()}</div>
              <pre style={{ whiteSpace: 'pre-wrap', marginTop: 8 }}>{JSON.stringify(item.body, null, 2)}</pre>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
