import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    if (!fd.get('name')?.toString().trim() || !fd.get('phone')?.toString().trim() || !fd.get('email')?.toString().trim()) {
      return
    }
    setSent(true)
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="label">Contact</span>
          <h1 className="display heading-xl">Let&apos;s plan your event</h1>
          <p className="body-lg">Call, WhatsApp, or send an enquiry. Based in Nairobi.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container contact-layout-responsive" className="contact-layout">
          <div>
            <h2 className="display heading-md" style={{ marginBottom: '0.75rem' }}>Get in touch</h2>
            <p style={{ color: '#4a453f', marginBottom: '1.5rem' }}>
              We respond with clear next steps. Prefer WhatsApp for the fastest reply.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {[
                { href: 'tel:+254700078008', label: 'Phone', value: '0700 078 008' },
                { href: 'https://wa.me/254700078008', label: 'WhatsApp', value: 'Chat with Beamat', external: true },
                { href: 'https://www.instagram.com/beamatlimited', label: 'Instagram', value: '@beamatlimited', external: true },
                { href: 'https://www.facebook.com/esther.badu.39948/', label: 'Facebook', value: 'Beamat on Facebook', external: true },
              ].map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.external ? '_blank' : undefined}
                  rel={m.external ? 'noopener noreferrer' : undefined}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.15rem',
                    background: '#fff', borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)',
                    color: 'var(--text-dark)',
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.82rem' }}>{m.label}</strong>
                    <span style={{ fontSize: '0.9rem', color: '#5a534c' }}>{m.value}</span>
                  </div>
                </a>
              ))}
              <div style={{ padding: '1rem 1.15rem', background: '#fff', borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)' }}>
                <strong style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-dark)' }}>Location</strong>
                <span style={{ fontSize: '0.9rem', color: '#5a534c' }}>Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          <div>
            {sent ? (
              <div style={{ padding: '2rem', background: 'rgba(201,168,124,0.15)', borderRadius: 16, textAlign: 'center', color: 'var(--champagne-deep)', fontWeight: 500 }}>
                Thanks. Your details are noted on this page. Please also reach us on 0700 078 008 or WhatsApp so we can confirm.
              </div>
            ) : (
              <form onSubmit={onSubmit} style={{ background: '#fff', padding: '1.75rem', borderRadius: 16, border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500 }}>
                    Your name *
                    <input name="name" required style={inputStyle} />
                  </label>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500 }}>
                    Phone *
                    <input name="phone" type="tel" required style={inputStyle} />
                  </label>
                </div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, marginBottom: '1rem' }}>
                  Email *
                  <input name="email" type="email" required style={inputStyle} />
                </label>
                <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500 }}>
                    Event type
                    <select name="eventType" style={inputStyle}>
                      <option value="">Select…</option>
                      <option>Corporate function</option>
                      <option>Product / brand launch</option>
                      <option>Celebration</option>
                      <option>Outdoor / marquee</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500 }}>
                    Event date
                    <input name="eventDate" type="date" style={inputStyle} />
                  </label>
                </div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, marginBottom: '1rem' }}>
                  Location / venue
                  <input name="location" style={inputStyle} placeholder="Nairobi or venue name" />
                </label>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, marginBottom: '1rem' }}>
                  Services required
                  <select name="services" style={inputStyle}>
                    <option value="">Select…</option>
                    <option>Tents / marquees</option>
                    <option>Drapery & décor</option>
                    <option>Lighting</option>
                    <option>LED screens</option>
                    <option>Sound</option>
                    <option>Full production</option>
                    <option>Multiple / other</option>
                  </select>
                </label>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, marginBottom: '1.25rem' }}>
                  Message
                  <textarea name="message" rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                </label>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send enquiry</button>
                <p style={{ fontSize: '0.78rem', color: '#7a736a', marginTop: '0.85rem' }}>
                  No email backend is configured yet. For production, connect Formspree, Netlify Forms, or a custom API.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

const inputStyle = {
  display: 'block',
  width: '100%',
  marginTop: '0.35rem',
  padding: '0.8rem 1rem',
  border: '1px solid rgba(0,0,0,0.12)',
  borderRadius: 8,
  fontFamily: 'inherit',
  fontSize: '0.95rem',
  background: '#efe9df',
  color: '#1c1917',
}
