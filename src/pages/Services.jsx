import { Link } from 'react-router-dom'
import tent1 from '../assets/tent1.jpg'
import drapery1 from '../assets/drapery1.jpg'
import lighting1 from '../assets/lighting1.jpg'
import concert1 from '../assets/concert1.jpg'
import sound1 from '../assets/sound1.jpg'
import corporate1 from '../assets/corporate1.jpg'

const services = [
  { id: 'tents', img: tent1, title: 'Tents & Marquee Structures', body: 'High-quality event tents and marquees that create beautiful, functional spaces for outdoor and semi-outdoor occasions.' },
  { id: 'drapery', img: drapery1, title: 'Event Drapery & Decorations', body: 'Elegant drapery and decoration that shape atmosphere and elevate every venue.' },
  { id: 'lighting', img: lighting1, title: 'Professional Lighting', body: 'Thoughtful lighting design that transforms spaces and highlights every important moment.' },
  { id: 'led', img: concert1, title: 'LED Screens & Displays', body: 'High-impact LED solutions for presentations, branding and immersive visual experiences.' },
  { id: 'sound', img: sound1, title: 'Professional Sound Systems', body: 'Clear, reliable audio so every message and performance is heard as intended.' },
  { id: 'production', img: corporate1, title: 'Corporate & Event Production', body: 'Full event management and production for corporate functions, launches and celebrations.' },
]

export default function Services() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="label">Services</span>
          <h1 className="display heading-xl">Everything your event needs to feel special</h1>
          <p className="body-lg">Structures, atmosphere, technology and production — delivered with care.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`service-detail ${i % 2 === 1 ? 'service-detail--reverse' : ''}`}
              style={{
                padding: '2.5rem 0',
                borderBottom: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <img src={s.img} alt={s.title} style={{ borderRadius: 16, width: '100%', aspectRatio: '4/3', objectFit: 'cover', direction: 'ltr' }} loading="lazy" />
              <div style={{ direction: 'ltr' }}>
                <h2 className="display heading-md" style={{ marginBottom: '0.85rem' }}>{s.title}</h2>
                <p style={{ color: '#4a453f', marginBottom: '1.25rem' }}>{s.body}</p>
                <Link to="/contact" className="btn btn-dark">Request a quote</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <h2 className="display heading-lg">Need a mix of services?</h2>
          <p className="body-lg">Tell us the plan. We&apos;ll recommend a practical package.</p>
          <div className="cta-row">
            <Link to="/contact" className="btn btn-primary">Talk to Beamat</Link>
            <a href="https://wa.me/254700078008" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  )
}
