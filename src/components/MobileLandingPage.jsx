import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Twitter, Linkedin, Github } from 'lucide-react';
import '../mobile.css';

export default function MobileLandingPage() {
  // Simple fade-in animation for sections
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.div className="mobile-container" initial="hidden" animate="show" exit="hidden">
      {/* Header */}
      <header className="mobile-header">
        <img src="/ceer.png" alt="CEER Logo" className="mobile-logo" />
        <h1 className="mobile-tagline">Center for Engineering Education & Research</h1>
      </header>

      {/* Hero Image */}
      <section className="mobile-hero">
        <img src="/collage.webp" alt="Hero collage" className="hero-image" />
      </section>

      {/* About CEER */}
      <section className="mobile-section" variants={fadeUp}>
        <h2>About CEER</h2>
        <p>
          The Center for Engineering Education & Research (CEER) at CMRCET fosters innovation, experiential learning,
          and advanced technical skills among students and educators. We bridge the gap between traditional academics
          and modern industry requirements through project‑based learning and hands‑on experiences.
        </p>
      </section>

      {/* Head of Department */}
      <section className="mobile-section" variants={fadeUp}>
        <h2>Head of the Department</h2>
        <div className="hod-mobile">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
            alt="Head of Department"
            className="hod-image"
          />
          <div className="hod-info">
            <h3>Dr. John Doe</h3>
            <p>Professor &amp; Head, CEER</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer mobile-footer">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <img src="/ceer.png" alt="CEER Logo" className="footer-logo" />
            <p className="footer-desc">
              Empowering the next generation of engineers through experiential learning and innovation.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon"><Twitter size={20} /></a>
              <a href="#" className="social-icon"><Linkedin size={20} /></a>
              <a href="#" className="social-icon"><Github size={20} /></a>
            </div>
          </div>
          <div className="footer-col links-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Platform</a></li>
              <li><a href="#">Educators</a></li>
              <li><a href="#">About CEER</a></li>
            </ul>
          </div>
          <div className="footer-col contact-col">
            <h4>Contact Us</h4>
            <ul>
              <li><span>CMRCET Campus, Kandlakoya, Hyderabad</span></li>
              <li><span>+91 12345 67890</span></li>
              <li><span>contact@ceer.cmrcet.ac.in</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} CEER CMRCET. All rights reserved.</p>
          <div className="crafted-text">Crafted with ❤️ by <span className="crafted-classcom">ClassCom.</span></div>
        </div>
      </footer>
    </motion.div>
  );
}
