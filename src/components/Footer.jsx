import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logo} alt="Beamat Ltd" width={52} height={52} />
            <p>Making Events Special. Professional event production in Nairobi, Kenya.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="tel:+254700078008">0700 078 008</a>
            <a href="https://wa.me/254700078008" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="https://www.instagram.com/beamatlimited" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.facebook.com/esther.badu.39948/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <p>Nairobi, Kenya</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Beamat Ltd. Making Events Special.</span>
          <span>Event production · Nairobi</span>
        </div>
      </div>
    </footer>
  )
}
