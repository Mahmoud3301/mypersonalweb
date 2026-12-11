import React, { useState } from 'react'
import Me from '../../assets/me1.webp'
import CV1Page1 from '../../assets/cv1_first.png'
import CV1Page2 from '../../assets/cv1_second.png'
import CV2Page1 from '../../assets/cv2.png'
import './home.css'
import HomeSocials from './HomeSocials'

const CV1_DRIVE_URL = 'https://drive.google.com/file/d/1IxjAms5zKQTRM0elj7JjA4mrrpLXWytJ/view?usp=drive_link'
const CV2_DRIVE_URL = 'https://drive.google.com/file/d/1EWHvDw-JMZcB6yswhog5hff8w89pGPuz/view?usp=sharing'

function Home() {
  const [lightboxImg, setLightboxImg] = useState(null)

  const scrollToCV = () => {
    const cvSection = document.getElementById('cv-section')
    if (cvSection) {
      cvSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openLightbox = (img) => {
    setLightboxImg(img)
  }

  const closeLightbox = () => {
    setLightboxImg(null)
  }

  return (
    <div className="home">
      {/* ===== Home Section ===== */}
      <div className="container home_container">
        <h4>Hello I'm</h4>
        <h1>Mahmoud Saeed</h1>
        <h4 className='text-light'>AI Engineer</h4>

        <div className="btns">
          <button className="btn btn-black" onClick={scrollToCV}>
            View CV
          </button>
          <a href="#contact" className="btn btn-yellow">Let's Talk</a>
        </div>

        <div className="me">
          <img src={Me} alt="Me" decoding="async" fetchPriority="high" />
        </div>

        <HomeSocials />
      </div>

      {/* ===== CV Section ===== */}
      <div id="cv-section" className="cv-section">
        <h2>My CV</h2>
        <p className="cv-hint">Click any page to view full size</p>

        {/* CV 1 - Detailed 2-Page Version */}
        <div className="cv-group">
          <h3 className="cv-group-title">CV 1 — Detailed Version (2 Pages)</h3>
          <div className="cv-cards">
            <div className="cv-card" onClick={() => openLightbox(CV1Page1)}>
              <h3>Page 1</h3>
              <img src={CV1Page1} alt="Mahmoud Saeed CV 1 - Page 1" loading="lazy" decoding="async" />
            </div>
            <div className="cv-card" onClick={() => openLightbox(CV1Page2)}>
              <h3>Page 2</h3>
              <img src={CV1Page2} alt="Mahmoud Saeed CV 1 - Page 2" loading="lazy" decoding="async" />
            </div>
          </div>

          <div className="download-btn">
            <a
              href={CV1_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-black"
            >
              ⬇ Download CV 1
            </a>
          </div>
        </div>

        <hr className="cv-divider" />

        {/* CV 2 - Compact 1-Page Version */}
        <div className="cv-group">
          <h3 className="cv-group-title">CV 2 — One-Page Version</h3>
          <div className="cv-cards">
            <div className="cv-card" onClick={() => openLightbox(CV2Page1)}>
              <img src={CV2Page1} alt="Mahmoud Saeed CV 2" loading="lazy" decoding="async" />
            </div>
          </div>

          <div className="download-btn">
            <a
              href={CV2_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-black"
            >
              ⬇ Download CV 2
            </a>
          </div>
        </div>

        <p className="download-msg">
          If you want to visit my{' '}
          <a
            href="https://www.linkedin.com/in/mahmoud-saeed-928623252"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>{' '}
          to see my skills and{' '}
          <a
            href="https://github.com/Mahmoud3301"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{' '}
          to see my projects.
        </p>
      </div>

      {/* ===== Lightbox ===== */}
      {lightboxImg && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">✕</button>
          <img
            src={lightboxImg}
            alt="CV Full View"
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}

export default Home
