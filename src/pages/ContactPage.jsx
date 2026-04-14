import { useState } from 'react'
import { C } from '../data/colors'
import { I } from '../data/icons'
import { PageHero, Btn } from '../components/Layout'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    if (form.name && form.email && form.message) {
      setSent(true)
      setTimeout(() => setSent(false), 4000)
      setForm({ name: '', email: '', subject: '', message: '' })
    }
  }

  const inp = {
    width: '100%', padding: '11px 16px', borderRadius: 8, border: `1px solid ${C.g300}`,
    fontSize: 15, fontFamily: 'Source Sans 3', outline: 'none', transition: 'border 0.2s', background: '#fff',
  }

  return (
    <>
      <PageHero label="Get in Touch" title="Contact Us"
        subtitle="Questions about our research, collaboration opportunities, or joining the lab? Reach out below." />

      <section style={{ padding: '56px 0 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 48 }}>
          {/* Form */}
          <div>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: C.bd, marginBottom: 22 }}>Send a Message</h2>
            {sent && <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 10, padding: '13px 20px', marginBottom: 18, color: '#065F46', fontWeight: 500 }}>Message sent successfully!</div>}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.g700, marginBottom: 5 }}>Name *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" style={inp}
                  onFocus={e => e.target.style.borderColor = C.blue} onBlur={e => e.target.style.borderColor = C.g300} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.g700, marginBottom: 5 }}>Email *</label>
                <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@buffalo.edu" style={inp}
                  onFocus={e => e.target.style.borderColor = C.blue} onBlur={e => e.target.style.borderColor = C.g300} />
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.g700, marginBottom: 5 }}>Subject</label>
              <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="What is this about?" style={inp}
                onFocus={e => e.target.style.borderColor = C.blue} onBlur={e => e.target.style.borderColor = C.g300} />
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.g700, marginBottom: 5 }}>Message *</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Your message..." rows={6}
                style={{ ...inp, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = C.blue} onBlur={e => e.target.style.borderColor = C.g300} />
            </div>
            <Btn onClick={handleSend} style={{ width: '100%', justifyContent: 'center' }}>Send Message →</Btn>
          </div>

          {/* Contact info */}
          <div>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: C.bd, marginBottom: 22 }}>Direct Contact</h2>
            {[
              { name: 'Dr. Chunming Qiao', sub: 'SUNY Distinguished Professor, CSE Chair', email: 'qiao@buffalo.edu' },
              { name: 'Xin Liu', sub: 'Lab Contact', email: 'xliu47@buffalo.edu' },
            ].map((c, i) => (
              <div key={i} style={{ background: C.g50, borderRadius: 12, padding: 24, marginBottom: 16, border: `1px solid ${C.g200}` }}>
                <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16, color: C.bd, marginBottom: 3 }}>{c.name}</h3>
                <div style={{ color: C.blue, fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}>{c.sub}</div>
                <a href={`mailto:${c.email}`} style={{ display: 'flex', alignItems: 'center', gap: 8, color: C.g700, fontSize: 14.5, textDecoration: 'none' }}>
                  <span style={{ width: 16, height: 16, color: C.blue }}>{I.mail}</span> {c.email}
                </a>
              </div>
            ))}
            <div style={{ background: C.g50, borderRadius: 12, padding: 24, border: `1px solid ${C.g200}` }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                <span style={{ width: 18, height: 18, color: C.blue, flexShrink: 0, marginTop: 2 }}>{I.pin}</span>
                <div>
                  <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: C.bd, marginBottom: 4 }}>Location</h4>
                  <p style={{ color: C.g500, fontSize: 14, lineHeight: 1.5, margin: 0 }}>Dept. of Computer Science & Engineering<br />University at Buffalo<br />338 Davis Hall, Buffalo, NY 14260</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <span style={{ width: 18, height: 18, color: C.blue, flexShrink: 0, marginTop: 2 }}>{I.link}</span>
                <div>
                  <h4 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: C.bd, marginBottom: 4 }}>Website</h4>
                  <a href="https://ubwp.buffalo.edu/cavas/" target="_blank" rel="noreferrer" style={{ color: C.blue, fontSize: 14, fontWeight: 500 }}>ubwp.buffalo.edu/cavas</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
