import { Link } from 'react-router-dom'
import GridMotion from '../components/GridMotion'
import InfiniteMenu from '../components/InfiniteMenu'
import CircularCarousel from '../components/CircularCarousel'
import CountUp from '../components/CountUp'
import ShareSheet from '../components/ShareSheet'
import tent1 from '../assets/tent1.jpg'
import tent2 from '../assets/tent2.jpg'
import stage1 from '../assets/stage1.jpg'
import lighting1 from '../assets/lighting1.jpg'
import event1 from '../assets/event1.jpg'
import drapery1 from '../assets/drapery1.jpg'
import corporate1 from '../assets/corporate1.jpg'
import concert1 from '../assets/concert1.jpg'
import party1 from '../assets/party1.jpg'
import sound1 from '../assets/sound1.jpg'
import conference1 from '../assets/conference1.jpg'

const heroItems = [
  tent1, stage1, lighting1, event1, drapery1, corporate1,
  concert1, tent2, party1, sound1, conference1, event1,
  lighting1, tent1, stage1, drapery1, corporate1, concert1,
  party1, sound1, tent2, conference1, stage1, lighting1,
]

const menuItems = [
  { image: tent1, link: '/services', title: 'Tents & Marquees', description: 'Structures that set the space.' },
  { image: drapery1, link: '/services', title: 'Drapery & Décor', description: 'Atmosphere you can feel.' },
  { image: lighting1, link: '/services', title: 'Lighting', description: 'Mood, focus, drama.' },
  { image: concert1, link: '/services', title: 'LED Screens', description: 'Visual impact at scale.' },
  { image: sound1, link: '/services', title: 'Sound Systems', description: 'Clear, reliable audio.' },
  { image: corporate1, link: '/services', title: 'Corporate Events', description: 'Production that runs clean.' },
  { image: stage1, link: '/services', title: 'Stage Setups', description: 'From first cue to final light.' },
  { image: event1, link: '/gallery', title: 'Full Production', description: 'Every layer, one team.' },
]

const cylinderItems = [
  { src: tent1, alt: 'Marquee tent structure', title: 'Marquees', subtitle: 'Structures' },
  { src: stage1, alt: 'Stage production setup', title: 'Stages', subtitle: 'Production' },
  { src: lighting1, alt: 'Event lighting', title: 'Lighting', subtitle: 'Atmosphere' },
  { src: drapery1, alt: 'Event drapery', title: 'Drapery', subtitle: 'Décor' },
  { src: corporate1, alt: 'Corporate event', title: 'Corporate', subtitle: 'Functions' },
  { src: concert1, alt: 'LED and screens', title: 'LED Screens', subtitle: 'Displays' },
  { src: party1, alt: 'Celebration setup', title: 'Celebrations', subtitle: 'Events' },
  { src: event1, alt: 'Full event production', title: 'Full production', subtitle: 'Complete' },
  { src: sound1, alt: 'Sound systems', title: 'Sound', subtitle: 'Audio' },
  { src: conference1, alt: 'Conference setup', title: 'Conferences', subtitle: 'Corporate' },
]

export default function Home() {
  return (
    <main>
      {/* HERO — Grid Motion */}
      <section className="hero-shell" aria-label="Hero">
        <div className="grid-wrap">
          <GridMotion
            items={heroItems}
            rows={4}
            aspectRatio={1.25}
            gap={12}
            radius={12}
            angle={-8}
            tilt={0}
            speed={28}
            direction="alternate"
            parallax={0.45}
            spotlight={0.55}
            dim={0.4}
            fade={0.45}
            grayscale={false}
          />
        </div>
        <div className="hero-content">
          <p className="label">Making Events Special</p>
          <h1 className="display heading-xl">
            Big moments.
            <span className="accent">Beautifully built.</span>
          </h1>
          <p className="body-lg">
            From the first setup to the final spotlight, we bring the space, sound, lighting and details together.
          </p>
          <div className="hero-ctas">
            <Link to="/contact" className="btn btn-primary">Let&apos;s Talk Events</Link>
            <Link to="/services" className="btn btn-secondary">See What We Do</Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section section-light">
        <div className="container" style={{ display: 'grid', gap: '2.5rem', alignItems: 'center' }}>
          <div style={{ maxWidth: 560 }}>
            <span className="label">Beamat Ltd</span>
            <h2 className="display heading-lg" style={{ margin: '0.75rem 0 1rem' }}>
              You bring the vision. We bring the setup.
            </h2>
            <p className="body-lg" style={{ color: '#4a453f' }}>
              Tents, drapery, lighting, screens and sound — the layers that turn a venue into something people remember.
            </p>
          </div>
          <img
            src={tent1}
            alt="Event tent structure"
            style={{ borderRadius: 20, width: '100%', maxWidth: 480, aspectRatio: '4/5', objectFit: 'cover', marginLeft: 'auto' }}
            loading="lazy"
          />
        </div>
      </section>

      {/* STATS */}
      <section className="section" style={{ borderTop: '1px solid rgba(201,168,124,0.12)', borderBottom: '1px solid rgba(201,168,124,0.12)' }}>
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

      {/* SERVICES */}
      <section className="section section-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="label">What we deliver</span>
            <h2 className="display heading-lg" style={{ margin: '0.5rem 0' }}>Complete event production</h2>
            <p style={{ color: '#5a534c', maxWidth: 480, margin: '0 auto' }}>
              Structure, atmosphere and technology — one team.
            </p>
          </div>
          {[
            { n: '01', t: 'Tents & Marquee Structures', d: 'High-quality structures that create the space for your event.' },
            { n: '02', t: 'Event Drapery & Decorations', d: 'Soft finishes and décor that shape how a room feels.' },
            { n: '03', t: 'Professional Lighting', d: 'Light that sets mood and puts the focus where it belongs.' },
            { n: '04', t: 'LED Screens & Displays', d: 'Clear, high-impact visuals for brand and content.' },
            { n: '05', t: 'Professional Sound Systems', d: 'Audio that stays clean from first word to last track.' },
            { n: '06', t: 'Corporate & Event Production', d: 'Full production so the day runs the way it should.' },
          ].map((s) => (
            <Link key={s.n} to="/services" className="service-row">
              <span className="service-num">{s.n}</span>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--champagne-deep)' }}>View →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* INFINITE MENU */}
      <section className="section menu-section">
        <div className="container" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          <span className="label">Explore</span>
          <h2 className="display heading-lg" style={{ marginTop: '0.5rem' }}>What we build for</h2>
        </div>
        <div style={{ height: 'min(70vh, 640px)', position: 'relative' }}>
          <InfiniteMenu items={menuItems} />
        </div>
      </section>

      {/* BENTO */}
      <section className="section section-soft">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="label">Why Beamat</span>
            <h2 className="display heading-lg" style={{ marginTop: '0.5rem' }}>Why teams trust us with the day</h2>
          </div>
          <div className="bento">
            <div className="bento-card bento-1">
              <h3>Experience that counts</h3>
              <p>Two decades on the ground. We know what works when the room fills up.</p>
            </div>
            <div className="bento-card bento-2">
              <h3>Quality equipment</h3>
              <p>Professional gear, presented properly — not just “good enough”.</p>
            </div>
            <div className="bento-card bento-3">
              <h3>Attention to detail</h3>
              <p>From structure to last light, the small things stay intentional.</p>
            </div>
            <div className="bento-card bento-4">
              <h3>Complete solutions</h3>
              <p>One team for tents, décor, light, screens and sound.</p>
            </div>
            <div className="bento-card bento-5">
              <h3>Making events special</h3>
              <p>The setting that lets your occasion do the talking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CYLINDER — React Bits CircularCarousel cylinder preset */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span className="label">Inspiration</span>
          <h2 className="display heading-lg" style={{ marginTop: '0.5rem' }}>Event environments we create</h2>
          <p style={{ color: 'var(--muted)', maxWidth: 440, margin: '0.5rem auto 0' }}>
            Drag the ring or let it drift — 3D production inspiration.
          </p>
        </div>
        <div style={{ height: 'min(640px, 80vh)', minHeight: 480, position: 'relative' }}>
          <CircularCarousel
            items={cylinderItems}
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
            gap={18}
            fadeColor="#0f0e0d"
            cornerRadius={14}
            captions
            intro="rise"
            perspective={1800}
          />
        </div>
        <p className="inspiration-note">Illustrative stock imagery — not specific Beamat project photos.</p>
        <div style={{ textAlign: 'center', marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/gallery" className="btn btn-secondary">Open full gallery</Link>
          <ShareSheet
            url={typeof window !== 'undefined' ? window.location.origin + '/' : 'https://beamat.co.ke'}
            title="Beamat Ltd — Making Events Special"
            theme="dark"
          />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="container">
          <h2 className="display heading-lg">Ready to set the scene?</h2>
          <p className="body-lg">Tell us what you&apos;re planning. We&apos;ll help you build it.</p>
          <div className="cta-row">
            <Link to="/contact" className="btn btn-primary">Talk to Beamat</Link>
            <a href="https://wa.me/254700078008" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  )
}
