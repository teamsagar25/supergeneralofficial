
import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight, Mail, Phone, MapPin,
  Clock, Sparkles, ArrowRight
} from 'lucide-react'
import './styles.css'
import logo from './Logo.jpeg'

function App() {
  return (
    <div className="site-shell">

      <header className="navbar">
        <a href="#home" className="brand">
          <img src={logo} alt="Dee International" />
        </a>
        <span className="status">
          <span className="status-dot"></span>
          Website under maintenance
        </span>
      </header>

      <main id="home">
        <section className="hero">

          <div className="hero-content">

            <div className="eyebrow">
              <Sparkles size={15} />
              SOMETHING NEW IS ON THE WAY
            </div>

            <h1>
              We're getting<br />
              ready for <span>2027.</span>
            </h1>

            <p className="hero-description">
              We're working behind the scenes to bring
              you a better digital experience. Our new
              website is currently under development
              and will be live soon after New Year 2027.
            </p>

            <div className="launch-info">
              <div className="launch-icon">
                <Clock size={21} />
              </div>
              <div>
                <strong>Coming Soon</strong>
                <span>See you in 2027</span>
              </div>
            </div>

            <a href="mailto:sales@deeinternational.com.np"
              className="contact-button">
              Get in touch
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="hero-visual">
            <div className="visual-circle circle-one"></div>
            <div className="visual-circle circle-two"></div>

            <div className="year-card">
              <span>THE NEXT CHAPTER</span>
              <strong>20<span>27</span></strong>
              <div className="year-line"></div>
              <p>A new experience awaits.</p>
              <Sparkles size={25} className="year-sparkle" />
            </div>

            <div className="floating-tag">
              <span className="status-dot"></span>
              Building something better
            </div>
          </div>

        </section>

        <section className="bottom-section">
          <div className="bottom-heading">
            <span>STAY CONNECTED</span>
            <h2>We're still here for you.</h2>
            <p>
              Our website is taking a short break,
              but our team is available for all your enquiries.
            </p>
          </div>

          <div className="contact-grid">

            <a href="mailto:sales@deeinternational.com.np"
              className="contact-item">
              <Mail size={20} />
              <div>
                <span>EMAIL US</span>
                <strong>sales@deeinternational.com.np</strong>
              </div>
              <ArrowRight size={17} />
            </a>

            <a href="tel:+9779705407460"
              className="contact-item">
              <Phone size={20} />
              <div>
                <span>CALL US</span>
                <strong>+977 9705407460</strong>
              </div>
              <ArrowRight size={17} />
            </a>

            <div className="contact-item">
              <MapPin size={20} />
              <div>
                <span>VISIT US</span>
                <strong>Golchha Chowk, Biratnagar, Nepal</strong>
              </div>
            </div>

          </div>
        </section>
      </main>

      <footer>
        <span>© 2026–2027 Dee International. All rights reserved.</span>
        <span>AUTHORIZED DISTRIBUTOR</span>
      </footer>

    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
