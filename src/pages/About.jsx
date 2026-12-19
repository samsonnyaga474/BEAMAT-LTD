import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp'
import corporate1 from '../assets/corporate1.jpg'

export default function About() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="label">About Beamat</span>
          <h1 className="display heading-xl">Making events special, for over two decades.</h1>
          <p className="body-lg">Nairobi-based event production focused on structures, atmosphere and technology.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container" style={{ display: 'grid', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <span className="label">Our approach</span>
            <h2 className="display heading-lg" style={{ margin: '0.75rem 0 1rem' }}>Built on execution</h2>
            <p style={{ color: '#4a453f', marginBottom: '1rem' }}>
              Beamat specialises in the layers that shape an event: tents and marquees, drapery, lighting, LED screens, sound, and full production.
            </p>
            <p style={{ color: '#4a453f' }}>
              We work with clients who need reliable, well-presented production — corporate functions, launches, celebrations and outdoor gatherings. Practical, quality-focused, and clear from enquiry to event day.
            </p>
          </div>
          <img src={corporate1} alt="Event production" style={{ borderRadius: 16, width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} loading="lazy" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats-grid">
            <div>
              <div className="stat-number"><CountUp end={20} suffix="+" /></div>
              <div className="stat-label">Years of Experience</div>
            </div>
            <div>
              <div className="stat-number"><CountUp end={100} suffix="+" /></div>
              <div className="stat-label">Events</div>
            </div>
            <div>
              <div className="stat-number"><CountUp end={1000} suffix="+" /></div>
              <div className="stat-label">Clients Served</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="label">Values</span>
            <h2 className="display heading-lg" style={{ marginTop: '0.5rem' }}>How we work</h2>
          </div>
          <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {[
              { t: 'Quality first', d: 'Professional equipment, presented with care.' },
              { t: 'Clear communication', d: 'Straightforward process from first call to event day.' },
              { t: 'Complete solutions', d: 'One team that understands structure, light and sound together.' },
            ].map((v) => (
              <div key={v.t} style={{ padding: '1.75rem', background: 'var(--charcoal-mid)', borderRadius: 14, border: '1px solid rgba(201,168,124,0.1)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--champagne)', marginBottom: '0.5rem' }}>{v.t}</h3>
                <p style={{ color: 'var(--muted-light)', fontSize: '0.95rem' }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <h2 className="display heading-lg">Planning something?</h2>
          <p className="body-lg">Tell us about the occasion. We&apos;ll help shape the setup.</p>
          <div className="cta-row">
            <Link to="/contact" className="btn btn-primary">Get in touch</Link>
            <a href="https://wa.me/254700078008" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  )
}
