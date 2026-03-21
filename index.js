import Link from 'next/link';
import Layout from '../components/Layout';

const services = [
  ['Company Registration', 'R880'],
  ['Tax Compliance Status', 'R490'],
  ['VAT Registration', 'R950'],
  ['Annual Returns', 'R350'],
  ['Beneficial Ownership', 'R450'],
  ['Tender Ready Pack', 'R6 990'],
];

export default function Home() {
  return (
    <Layout>
      <div className="container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 0 28px' }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>Tax Peeple</div>
            <div style={{ opacity: 0.7 }}>Compliance infrastructure for SMEs</div>
          </div>
          <div style={{ display:'flex', gap:12 }}>
            <Link href="/dashboard" className="button button-secondary">Dashboard Demo</Link>
            <Link href="/funnel" className="button button-primary">Start Funnel</Link>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '1.2fr 1fr', alignItems:'start' }}>
          <div>
            <div style={{ display:'inline-block', padding:'10px 14px', borderRadius:999, background:'rgba(52,211,153,.12)', color:'#86efac', border:'1px solid rgba(52,211,153,.2)' }}>
              Built for South African founders
            </div>
            <h1 style={{ fontSize: 56, lineHeight: 1.05, margin:'18px 0 0', fontWeight: 900 }}>
              Register, manage, and grow your business the compliant way.
            </h1>
            <p style={{ maxWidth: 680, fontSize: 20, opacity: .78, marginTop: 18 }}>
              Tax Peeple combines a service-led website, a SaaS dashboard, and a lead funnel in one deployable frontend.
            </p>
            <div style={{ display:'flex', gap:14, marginTop: 28 }}>
              <Link href="/funnel" className="button button-primary">Launch Funnel</Link>
              <Link href="/dashboard" className="button button-secondary">View Dashboard</Link>
            </div>
          </div>

          <div className="card">
            <div style={{ opacity:.7 }}>Compliance Health</div>
            <div style={{ fontSize: 54, fontWeight: 900, marginTop: 10 }}>92/100</div>
            <div style={{ height: 12, background:'#1e293b', borderRadius:999, marginTop:18 }}>
              <div style={{ width:'92%', height:'100%', background:'#34d399', borderRadius:999 }} />
            </div>
            <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', marginTop:24 }}>
              <div className="card" style={{ padding:18 }}>
                <div style={{ opacity:.7 }}>Pending Orders</div>
                <div style={{ fontSize:28, fontWeight:800, marginTop:8 }}>3</div>
              </div>
              <div className="card" style={{ padding:18 }}>
                <div style={{ opacity:.7 }}>Next Deadline</div>
                <div style={{ fontSize:22, fontWeight:800, marginTop:8 }}>Annual Returns</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 54 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800 }}>Services</h2>
          <div className="grid" style={{ gridTemplateColumns:'repeat(3, 1fr)', marginTop:20 }}>
            {services.map(([title, price]) => (
              <div key={title} className="card">
                <div style={{ display:'flex', justifyContent:'space-between', gap:12 }}>
                  <div style={{ fontSize:22, fontWeight:700 }}>{title}</div>
                  <div style={{ color:'#86efac', fontWeight:700 }}>{price}</div>
                </div>
                <p style={{ opacity:.72, marginTop:12 }}>Conversion-focused service card for high-intent founders.</p>
                <Link href="/funnel" className="button button-primary" style={{ marginTop:16 }}>Select Service</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
