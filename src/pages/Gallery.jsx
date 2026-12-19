import { useState } from 'react'
import { Link } from 'react-router-dom'
import CircularCarousel from '../components/CircularCarousel'
import ShareSheet from '../components/ShareSheet'
import tent1 from '../assets/tent1.jpg'
import tent2 from '../assets/tent2.jpg'
import stage1 from '../assets/stage1.jpg'
import lighting1 from '../assets/lighting1.jpg'
import drapery1 from '../assets/drapery1.jpg'
import corporate1 from '../assets/corporate1.jpg'
import concert1 from '../assets/concert1.jpg'
import event1 from '../assets/event1.jpg'
import party1 from '../assets/party1.jpg'
import sound1 from '../assets/sound1.jpg'
import conference1 from '../assets/conference1.jpg'

const all = [
  { src: tent1, cat: 'tents', label: 'Marquee structures' },
  { src: drapery1, cat: 'drapery', label: 'Drapery & décor' },
  { src: lighting1, cat: 'lighting', label: 'Lighting design' },
  { src: stage1, cat: 'stages', label: 'Stage production' },
  { src: corporate1, cat: 'corporate', label: 'Corporate functions' },
  { src: concert1, cat: 'stages', label: 'Screens & displays' },
  { src: tent2, cat: 'tents', label: 'Event tents' },
  { src: conference1, cat: 'corporate', label: 'Conferences' },
  { src: event1, cat: 'lighting', label: 'Event atmosphere' },
  { src: party1, cat: 'corporate', label: 'Celebrations' },
  { src: sound1, cat: 'stages', label: 'Sound systems' },
]

const filters = ['all', 'tents', 'drapery', 'lighting', 'stages', 'corporate']

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const filtered = filter === 'all' ? all : all.filter((i) => i.cat === filter)
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="label">Gallery</span>
          <h1 className="display heading-xl">Event environments & production</h1>
          <p className="body-lg">Explore setups and production inspiration. Imagery is illustrative stock, not specific project photos.</p>
        </div>
      </section>

      {/* 3D Cylinder Carousel — React Bits */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h2 className="display heading-md">3D showcase</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Drag or let it drift — genuine cylindrical arrangement.</p>
        </div>
        <div style={{ height: 'min(680px, 85vh)', minHeight: 500, position: 'relative' }}>
          <CircularCarousel
            items={[
              { src: tent1, alt: 'Marquee', title: 'Marquees', subtitle: 'Structures' },
              { src: stage1, alt: 'Stage', title: 'Stages', subtitle: 'Production' },
              { src: lighting1, alt: 'Lighting', title: 'Lighting', subtitle: 'Atmosphere' },
              { src: drapery1, alt: 'Drapery', title: 'Drapery', subtitle: 'Décor' },
              { src: corporate1, alt: 'Corporate', title: 'Corporate', subtitle: 'Functions' },
              { src: concert1, alt: 'LED', title: 'LED Screens', subtitle: 'Displays' },
              { src: party1, alt: 'Party', title: 'Celebrations', subtitle: 'Events' },
              { src: event1, alt: 'Event', title: 'Full production', subtitle: 'Complete' },
              { src: sound1, alt: 'Sound', title: 'Sound', subtitle: 'Audio' },
              { src: conference1, alt: 'Conference', title: 'Conferences', subtitle: 'Corporate' },
            ]}
            preset="cylinder"
            autoplay="drift"
            speed={10}
            direction="left"
            draggable
            momentum={0.65}
            snap
            pauseOnHover
            focusOnClick
            cardWidth={180}
            aspectRatio={0.72}
            gap={16}
            fadeColor="#0f0e0d"
            cornerRadius={14}
            captions
            intro="rise"
            perspective={1800}
          />
        </div>
        <p className="inspiration-note">Illustrative stock imagery — not specific Beamat project photos.</p>
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <ShareSheet
            url={typeof window !== 'undefined' ? window.location.href : 'https://beamat.co.ke/gallery'}
            title="Beamat Ltd Gallery — Making Events Special"
            theme="dark"
          />
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem' }}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: 999,
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  border: '1px solid rgba(0,0,0,0.1)',
                  background: filter === f ? 'var(--charcoal)' : '#fff',
                  color: filter === f ? 'var(--ivory)' : '#5a534c',
                }}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
            {filtered.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightbox(item.src)}
                style={{
                  position: 'relative',
                  aspectRatio: '4/5',
                  borderRadius: 14,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: 'none',
                  padding: 0,
                }}
              >
                <img src={item.src} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                <span style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '1rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.6))',
                  color: '#fff', fontSize: '0.85rem', textAlign: 'left',
                }}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
          }}
        >
          <button type="button" onClick={() => setLightbox(null)} aria-label="Close" style={{
            position: 'absolute', top: '1.5rem', right: '1.5rem', width: 48, height: 48,
            borderRadius: '50%', background: 'rgba(255,255,255,0.12)', color: '#fff', fontSize: '1.5rem',
          }}>×</button>
          <img src={lightbox} alt="" style={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: 8, objectFit: 'contain' }} onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <section className="final-cta">
        <div className="container">
          <h2 className="display heading-lg">Like the direction?</h2>
          <p className="body-lg">Let&apos;s talk about your event setup.</p>
          <div className="cta-row">
            <Link to="/contact" className="btn btn-primary">Enquire now</Link>
            <a href="https://wa.me/254700078008" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  )
}
