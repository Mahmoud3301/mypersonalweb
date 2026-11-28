import React, { useState } from 'react'
import './papers.css'
import CertificateImg from '../../assets/certificate_best_paper.jpg'
import { FaAward, FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaUniversity, FaExternalLinkAlt } from 'react-icons/fa'

function Papers() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  return (
    <section id="papers" className="papers">
      <div className="top_section">
        <h5>Honors & Publications</h5>
        <h2>Papers</h2>
      </div>

      <div className="container papers_container">
        <article className="paper_card">
          {/* Certificate Image Preview */}
          <div className="paper_img_wrapper" onClick={() => setIsLightboxOpen(true)}>
            <div className="award_badge">
              <FaAward /> Best Paper Award
            </div>
            <img src={CertificateImg} alt="Certificate of Best Paper Awarded - IC-FTAI 2026" />
            <span className="paper_img_hint">🔍 Click to view full certificate</span>
          </div>

          {/* Paper Details */}
          <div className="paper_details">
            <div className="paper_header">
              <span className="conference_tag">IC-FTAI 2026</span>
              <span className="ieee_tag">IEEE Egypt Joint Chapter</span>
            </div>

            <h3 className="paper_title">
              The Guardian: An Autonomous Security Robot Integrating Computer Vision, Reinforcement Learning, and Zero Trust Cybersecurity for Smart Homes
            </h3>

            <div className="paper_meta">
              <p>
                <FaUniversity className="meta_icon" />
                <span><strong>Conference:</strong> International Conference on Future Telecommunications and Artificial Intelligence (IC-FTAI'2026)</span>
              </p>
              <p>
                <FaMapMarkerAlt className="meta_icon" />
                <span><strong>Location:</strong> Alexandria, Egypt &bull; Grand Plaza Hotel</span>
              </p>
              <p>
                <FaCalendarAlt className="meta_icon" />
                <span><strong>Date:</strong> November 23–26, 2026</span>
              </p>
              <p>
                <FaUsers className="meta_icon" />
                <span>
                  <strong>Authors:</strong> Sahar I. Ghanem, Mohammed Maher Mohammed, Mohab Farid Sabra, Mina Saher Samy, <span className="author_highlight">Mahmoud Saeed Saad</span>, Youssef Mahmoud Abdullah
                </span>
              </p>
            </div>

            <p className="paper_description text-light">
              Engineered an autonomous mobile security robot deployed on Raspberry Pi 5 edge hardware. Integrates custom YOLOv8 and OpenCV for real-time human detection and weapon identification, a PPO-based Reinforcement Learning agent for dynamic navigation and patrol routing, cross-platform Flutter control, and an end-to-end Zero-Trust Architecture with SHA-256 data verification.
            </p>

            <div className="paper_actions">
              <button className="btn btn-yellow" onClick={() => setIsLightboxOpen(true)}>
                <FaAward style={{ marginRight: '6px' }} /> View Certificate
              </button>
              <a
                href="https://github.com/Mahmoud3301/The_Guardian_app"
                target="_blank"
                rel="noreferrer"
                className="btn btn-black"
              >
                Project Repository <FaExternalLinkAlt style={{ marginLeft: '6px', fontSize: '0.8rem' }} />
              </a>
            </div>
          </div>
        </article>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="paper_lightbox_overlay" onClick={() => setIsLightboxOpen(false)}>
          <button className="paper_lightbox_close" onClick={() => setIsLightboxOpen(false)} aria-label="Close">
            ✕
          </button>
          <img
            src={CertificateImg}
            alt="Certificate of Best Paper Awarded - Full View"
            className="paper_lightbox_img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

export default Papers
