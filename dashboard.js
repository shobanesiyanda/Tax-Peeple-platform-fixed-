import Layout from '../components/Layout';

const companies = [
  { name: 'Peeple Logistics (Pty) Ltd', score: 92, status: 'Active' },
  { name: 'Peeple Media (Pty) Ltd', score: 74, status: 'Review needed' },
];

const orders = [
  { id: 'TP-1024', service: 'Company Registration', status: 'Documents Review', progress: '35%' },
  { id: 'TP-1025', service: 'Tax Compliance Status', status: 'Submitted', progress: '75%' },
  { id: 'TP-1026', service: 'Annual Returns', status: 'Completed', progress: '100%' },
];

function Metric({ title, value, subtitle }) {
  return (
    <div className="card">
      <div style={{ opacity:.7 }}>{title}</div>
      <div style={{ fontSize:34, fontWeight:800, marginTop:8 }}>{value}</div>
      <div style={{ opacity:.7, marginTop:8 }}>{subtitle}</div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Layout>
      <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', minHeight:'100vh' }}>
        <aside style={{ borderRight:'1px solid rgba(255,255,255,.08)', padding:24 }}>
          <div style={{ fontSize:28, fontWeight:800 }}>Tax Peeple</div>
          <div style={{ opacity:.7, marginTop:4 }}>SaaS dashboard</div>
          <div style={{ marginTop:28, display:'grid', gap:10 }}>
            {['Dashboard','Companies','Orders','Documents','Compliance','Billing','Settings'].map((item, i) => (
              <div key={item} style={{
                padding:'14px 16px',
                borderRadius:16,
                background: i === 0 ? '#34d399' : 'transparent',
                color: i === 0 ? '#020617' : 'white',
                border: i === 0 ? 'none' : '1px solid rgba(255,255,255,.08)',
                fontWeight:700
              }}>{item}</div>
            ))}
          </div>
        </aside>

        <main className="container">
          <h1 style={{ fontSize:40, fontWeight:900, marginTop:10 }}>Founder Dashboard</h1>
          <p style={{ opacity:.7, marginTop:8 }}>Track compliance, companies, and order status from one interface.</p>

          <div className="grid" style={{ gridTemplateColumns:'repeat(4, 1fr)', marginTop:24 }}>
            <Metric title="Compliance Score" value="83/100" subtitle="Across all tracked companies" />
            <Metric title="Companies" value="2" subtitle="Active company profiles" />
            <Metric title="Open Orders" value="3" subtitle="In progress this week" />
            <Metric title="Alerts" value="2" subtitle="Deadlines need attention" />
          </div>

          <div className="grid" style={{ gridTemplateColumns:'1.15fr .85fr', marginTop:24 }}>
            <div className="card">
              <h2 style={{ fontSize:26, fontWeight:800, marginBottom:16 }}>Companies</h2>
              <div style={{ display:'grid', gap:14 }}>
                {companies.map(c => (
                  <div key={c.name} style={{ padding:18, borderRadius:18, border:'1px solid rgba(255,255,255,.08)', background:'#020617' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', gap:12 }}>
                      <div>
                        <div style={{ fontWeight:700 }}>{c.name}</div>
                        <div style={{ opacity:.7, marginTop:4 }}>{c.status}</div>
                      </div>
                      <div style={{ padding:'8px 12px', borderRadius:999, background:'rgba(52,211,153,.12)', color:'#86efac', height:'fit-content' }}>
                        Score {c.score}
                      </div>
                    </div>
                    <div style={{ height:12, background:'#1e293b', borderRadius:999, marginTop:16 }}>
                      <div style={{ width:`${c.score}%`, height:'100%', background:'#34d399', borderRadius:999 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize:26, fontWeight:800, marginBottom:16 }}>Lead Funnel Snapshot</h2>
              <div style={{ display:'grid', gap:12 }}>
                {[
                  ['Website visitors', '12,480'],
                  ['Form starts', '1,142'],
                  ['Paid checkouts', '213'],
                  ['Bundle upsells', '71'],
                ].map(([label, value]) => (
                  <div key={label} style={{ display:'flex', justifyContent:'space-between', padding:'14px 16px', borderRadius:18, border:'1px solid rgba(255,255,255,.08)', background:'#020617' }}>
                    <span style={{ opacity:.82 }}>{label}</span>
                    <span style={{ fontWeight:700 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop:24 }}>
            <h2 style={{ fontSize:26, fontWeight:800, marginBottom:16 }}>Orders</h2>
            <div style={{ overflow:'hidden', borderRadius:18, border:'1px solid rgba(255,255,255,.08)' }}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', padding:16, background:'#020617', opacity:.7 }}>
                <div>Order ID</div><div>Service</div><div>Status</div><div>Progress</div>
              </div>
              {orders.map(o => (
                <div key={o.id} style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', padding:16, borderTop:'1px solid rgba(255,255,255,.08)' }}>
                  <div style={{ fontWeight:700 }}>{o.id}</div>
                  <div>{o.service}</div>
                  <div>{o.status}</div>
                  <div>{o.progress}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
