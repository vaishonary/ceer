import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Twitter, Linkedin, Github, ChevronRight } from 'lucide-react';
import '../mobile.css';

export default function MobileLandingPage() {
  const [loading, setLoading] = useState(true);
  const smoothEase = [0.16, 1, 0.3, 1];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: smoothEase } },
  };

  const itemText3D = {
    hidden: { opacity: 0, rotateX: 90, y: 30 },
    show: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 0.9, ease: smoothEase } },
  };

  const pathDraw = {
    hidden: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { duration: 2, ease: "easeInOut" } },
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="m-splash"
          className="splash-screen-dark"
          initial={{ y: 0 }}
          exit={{ y: "-100vh" }}
          transition={{ duration: 0.8, ease: smoothEase }}
        >
          <div className="splash-content-wrapper">
            <motion.div
              className="splash-logo-container"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: smoothEase, delay: 0.2 }}
            >
              <img src="/CMRCET.jpeg" alt="CMRCET Logo" />
              <div className="logo-divider" />
              <img src="/ceer.png" alt="CEER Logo" />
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <motion.div className="m-container" key="m-app" initial="hidden" animate="show">
          
          {/* Mobile Nav */}
          <motion.header className="m-nav-premium" variants={fadeUp}>
            <div className="logo-pill m-logo-pill-override">
              <img src="/CMRCET.jpeg" alt="CMRCET Logo" className="cmrcet-logo-nav" style={{height: '2.5rem'}} />
              <div className="logo-divider" style={{height: '24px'}} />
              <img src="/ceer.png" alt="CEER Logo" className="ceer-logo" style={{height: '1.8rem'}} />
            </div>
          </motion.header>

          {/* Hero Section */}
          <section className="m-hero-premium">
            <div className="m-hero-text-area">
              <motion.span className="welcome-text" variants={fadeUp} style={{ fontSize: '3rem' }}>Welcome!</motion.span>
              <motion.div className="left-subtitle" variants={fadeUp}>CENTER FOR ENGINEERING EDUCATION & RESEARCH</motion.div>
              
              <h1 className="split-headline" style={{ perspective: 1000, fontSize: '3rem', lineHeight: '1.1', marginBottom: '2rem' }}>
                <motion.div variants={itemText3D}>
                  <span className="text-blue">Dynamic</span> learning.<br />
                </motion.div>
                <motion.div variants={itemText3D}>
                  <span className="text-outline">Experiential</span><br />
                </motion.div>
                <motion.div variants={itemText3D}>
                  <span className="text-gradient">projects.</span>
                </motion.div>
              </h1>

              <motion.div className="m-hero-cta" variants={fadeUp}>
                <button className="btn-get-app-large primary" style={{ width: '100%' }}>Explore Programs</button>
              </motion.div>
            </div>

            <motion.div className="m-hero-image-premium" variants={fadeUp}>
              <img src="/college.webp" alt="Campus Life" />
              <div className="classcom-watermark m-watermark-override">ClassCom.</div>
            </motion.div>
          </section>

          {/* Footer - reuse premium global classes with mobile tweaks */}
          <footer className="site-footer m-site-footer">
            <div className="footer-glow" />
            <div className="footer-grid" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
              <div className="footer-col brand-col" style={{ textAlign: 'center', alignItems: 'center' }}>
                <img src="/ceer.png" alt="CEER Logo" className="footer-logo" />
                <p className="footer-desc" style={{ maxWidth: '100%' }}>
                  Empowering the next generation of engineers through experiential learning and innovation.
                </p>
                <div className="footer-socials" style={{ justifyContent: 'center' }}>
                  <a href="#" className="social-icon"><Twitter size={20} /></a>
                  <a href="#" className="social-icon"><Linkedin size={20} /></a>
                  <a href="#" className="social-icon"><Github size={20} /></a>
                </div>
              </div>
            </div>
            <div className="footer-bottom" style={{ flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
              <p className="copyright">&copy; {new Date().getFullYear()} CEER CMRCET. All rights reserved.</p>
              <div className="crafted-text">Crafted with ❤️ by <span className="crafted-classcom">ClassCom.</span></div>
            </div>
          </footer>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
