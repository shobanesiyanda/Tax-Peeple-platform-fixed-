import { useState } from 'react';
import Layout from '../components/Layout';

const services = ['Company Registration', 'Tax Compliance Status', 'VAT Registration', 'Annual Returns'];
const packs = ['Starter Compliance Pack', 'Tax Ready Pack', 'Tender Ready Pack'];

export default function Funnel() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(services[0]);
  const [pack, setPack] = useState(packs[0]);

  return (
    <Layout>
      <div className="container">
        <h1 style={{ fontSize: 42, fontWeight: 900 }}>Lead Funnel</h1>
        <p style={{ opacity:.7, marginTop:8 }}>Company Partners-style lead capture, routing, upsell, and checkout flow.</p>

        <div className="grid" style={{ gridTemplateColumns:'repeat(4,1fr)', marginTop:24 }}>
          {[1,2,3,4].map(n => (
            <div key={n} style={{
              padding:'14px 16px',
              borderRadius:16,
              border: step >= n ? '1px solid #34d399' : '1px solid rgba(255,255,255,.08)',
              background: step >= n ? 'rgba(52,211,153,.10)' : '#0f172a',
              color: step >= n ? '#86efac' : 'rgba(255,255,255,.7)'
            }}>Step {n}</div>
          ))}
        </div>

        <div className="card" style={{ marginTop:24 }}>
          {step === 1 && (
            <div className="grid" style={{ gridTemplateColumns:'1fr 1fr' }}>
              <div>
                <h2 style={{ fontSize:30, fontWeight:800 }}>Capture the lead</h2>
                <p style={{ opacity:.7, marginTop:10 }}>Collect founder details before service selection.</p>
              </div>
              <div style={{ display:'grid', gap:14 }}>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" style={{ padding:'14px 16px', borderRadius:16, border:'1px solid rgba(255,255,255,.08)', background:'#020617', color:'white' }} />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" style={{ padding:'14px 16px', borderRadius:16, border:'1px solid rgba(255,255,255,.08)', background:'#020617', color:'white' }} />
                <button className="button button-primary" onClick={() => setStep(2)}>Continue</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize:30, fontWeight:800 }}>Choose service</h2>
              <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', marginTop:16 }}>
                {services.map(s => (
                  <button key={s} onClick={() => setService(s)} style={{
                    textAlign:'left', padding:'16px 18px', borderRadius:16,
                    border: service === s ? '1px solid #34d399' : '1px solid rgba(255,255,255,.08)',
                    background: service === s ? 'rgba(52,211,153,.10)' : '#020617',
                    color:'white'
                  }}>{s}</button>
                ))}
              </div>
              <button className="button button-primary" style={{ marginTop:18 }} onClick={() => setStep(3)}>Continue</button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 style={{ fontSize:30, fontWeight:800 }}>Bundle upsell</h2>
              <div className="grid" style={{ gridTemplateColumns:'repeat(3,1fr)', marginTop:16 }}>
                {packs.map(p => (
                  <button key={p} onClick={() => setPack(p)} style={{
                    textAlign:'left', padding:'16px 18px', borderRadius:16,
                    border: pack === p ? '1px solid #34d399' : '1px solid rgba(255,255,255,.08)',
                    background: pack === p ? 'rgba(52,211,153,.10)' : '#020617',
                    color:'white'
                  }}>{p}</button>
                ))}
              </div>
              <button className="button button-primary" style={{ marginTop:18 }} onClick={() => setStep(4)}>Continue</button>
            </div>
          )}

          {step === 4 && (
            <div className="grid" style={{ gridTemplateColumns:'1fr 1fr' }}>
              <div>
                <h2 style={{ fontSize:30, fontWeight:800 }}>Checkout summary</h2>
                <div style={{ marginTop:16, display:'grid', gap:10, padding:16, borderRadius:18, border:'1px solid rgba(255,255,255,.08)', background:'#020617' }}>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{ opacity:.7 }}>Lead</span><span>{name || 'Founder'}</span></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{ opacity:.7 }}>Email</span><span>{email || 'email@example.com'}</span></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{ opacity:.7 }}>Service</span><span>{service}</span></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{ opacity:.7 }}>Bundle</span><span>{pack}</span></div>
                </div>
              </div>
              <div style={{ padding:20, borderRadius:18, border:'1px solid rgba(52,211,153,.24)', background:'rgba(52,211,153,.10)' }}>
                <div style={{ color:'#86efac' }}>Automation handoff</div>
                <div style={{ fontSize:36, fontWeight:900, marginTop:8 }}>Lead captured and routed</div>
                <p style={{ marginTop:12, opacity:.9 }}>This is the handoff point for payment, CRM tagging, email automation, and follow-up sequences.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
