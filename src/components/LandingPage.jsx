import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle, BarChart3, Users, ArrowRight, Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

export default function LandingPage() {
  const [loading, setLoading] = useState(true);
  const smoothEase = [0.16, 1, 0.3, 1];
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemFadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: smoothEase } },
  };

  const itemFadeDown = {
    hidden: { opacity: 0, y: -30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: smoothEase } },
  };

  const itemFadeIn = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 1.2, ease: smoothEase } },
  };

  const itemImageReveal = {
    hidden: { opacity: 0, x: 150 },
    show: { opacity: 1, x: 0, transition: { duration: 1.2, ease: smoothEase } },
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
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="splash"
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
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
              transition={{ duration: 0.8, ease: smoothEase, delay: 0.2 }}
            >
              <motion.img
                src="/CMRCET.jpeg"
                alt="CMRCET Logo"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              />
              <motion.div
                className="logo-divider"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 60, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              />
              <motion.img
                src="/ceer.png"
                alt="CEER Logo"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              />
            </motion.div>
            <motion.div
              className="splash-loading-track"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 250 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              transition={{ delay: 0.8, duration: 0.6, ease: smoothEase }}
            >
              <motion.div
                className="splash-loading-bar"
                animate={{ x: ["-100%", "300%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            </motion.div>
          </div>
          <div className="splash-classcom">ClassCom.</div>
        </motion.div>
      ) : (
        <motion.div
          key="main-app"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <div className="vibrant-split-container">
            {/* Top Navigation */}
            <motion.header className="split-nav" variants={itemFadeDown}>
              <div className="nav-brand">
                <div className="logo-pill">
                  <img src="/CMRCET.jpeg" alt="CMRCET Logo" className="cmrcet-logo-nav" />
                  <div className="logo-divider" />
                  <img src="/ceer.png" alt="CEER Logo" className="ceer-logo" />
                </div>
              </div>
              <div className="nav-links">
  <a href="#">Home</a>
  <a href="#">Platform</a>
  <a href="#">Educators</a>
  <a href="#">About</a>

  <button
    className="faculty-nav-btn"
    onClick={() => navigate("/Faculty")}
  >
    Faculty Portal
  </button>
</div>
              <div className="nav-action">
                <button className="btn-nav-login">Sign in</button>
                <button className="btn-nav-signup">
                  Register now <ArrowRight size={16} className="btn-arrow" />
                </button>
              </div>
            </motion.header>

            {/* Main Split Content */}
            <main className="split-main">

              {/* Left Side: Dark Text Area */}
              <div className="split-left">
                <div className="left-content-wrapper">
                  <motion.span className="welcome-text" variants={itemFadeUp}>Welcome!</motion.span>
                  <motion.div className="left-subtitle" variants={itemFadeUp}>CENTER FOR ENGINEERING EDUCATION & RESEARCH</motion.div>
                  <h1 className="split-headline" style={{ perspective: 1000 }}>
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
                </div>
                {/* Left Side Lines (Outside) */}
                <motion.div className="decorative-border-lines left-lines" variants={itemFadeIn}>
                  <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line dark-stroke l-a">
                    <motion.polyline points="100,0 40,150 85,250 30,550 95,650 45,850 100,1000" variants={pathDraw} />
                  </svg>
                  <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line dark-stroke l-b">
                    <motion.polyline points="100,0 70,100 60,300 60,500 70,700 70,900 100,1000" variants={pathDraw} />
                  </svg>
                </motion.div>
                <motion.div className="classcom-watermark" variants={itemFadeIn}>ClassCom.</motion.div>
              </div>

              {/* Right Side: Vibrant Mesh & Glass UI */}
              <motion.div className="split-right" variants={itemImageReveal}>
                {/* Decorative Topographic Lines (optional, hidden on mobile) */}
                <div className="decorative-border-lines right-lines mobile-hidden">
                  <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l1">
                    <motion.polyline points="100,0 50,100 80,300 40,500 90,700 50,900 100,1000" variants={pathDraw} />
                  </svg>
                  <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l2">
                    <motion.polyline points="100,0 30,100 90,300 20,500 100,700 30,900 100,1000" variants={pathDraw} />
                  </svg>
                  <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l3">
                    <motion.polyline points="100,0 70,100 60,300 60,500 70,700 70,900 100,1000" variants={pathDraw} />
                  </svg>
                  <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l4">
                    <motion.polyline points="100,0 40,150 85,250 30,550 95,650 45,850 100,1000" variants={pathDraw} />
                  </svg>
                </div>
              </motion.div>
            </main>
          </div>

          {/* Stats and CTA Section */}
          <motion.section className="stats-banner-section" variants={itemFadeUp}>
            <div className="split-cta-group">
              <button className="btn-get-app-large primary">Explore Programs</button>
              <button className="btn-get-app-large outline">Watch Video</button>
            </div>
            <div className="split-stats">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Innovators</p>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <h3>20+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <h3>100%</h3>
                <p>Experiential</p>
              </div>
            </div>
          </motion.section>

          {/* About CEER Section */}
          <motion.section className="about-ceer-section" variants={itemFadeUp}>
            <h2 className="section-title">About CEER</h2>
            <div className="about-content">
              <p>
                The Center for Engineering Education & Research (CEER) at CMRCET is a dedicated hub for fostering
                innovation, experiential learning, and advanced technical skills among students and educators. We bridge
                the gap between traditional academics and modern industry requirements through project-based learning and
                hands-on experiences.
              </p>
              <p style={{ marginTop: '1rem' }}>
                Our mission is to cultivate a dynamic environment where ideas flourish, research thrives, and the next
                generation of engineers is empowered to solve real‑world problems.
              </p>
            </div>
          </motion.section>

          {/* Head of Department Section */}
          <motion.section className="hod-section" variants={itemFadeUp}>
            <h2 className="section-title">Head of the Department</h2>
            <div className="hod-layout">
              <div className="hod-image-wrapper">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop" alt="Head of Department" />
              </div>
              <div className="hod-content">
                <h3>Dr. John Doe</h3>
                <p style={{ marginBottom: '1rem', color: 'var(--brand-blue)', fontWeight: '600' }}>Professor & Head, CEER</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                  ex ea commodo consequat.
                </p>
                <p style={{ marginTop: '1rem' }}>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                  laborum.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Footer */}
          <footer className="site-footer">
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
                  <li>
                    <MapPin size={18} />
                    <span>CMRCET Campus, Kandlakoya, Hyderabad</span>
                  </li>
                  <li>
                    <Phone size={18} />
                    <span>+91 12345 67890</span>
                  </li>
                  <li>
                    <Mail size={18} />
                    <span>contact@ceer.cmrcet.ac.in</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p className="copyright">&copy; {new Date().getFullYear()} CEER CMRCET. All rights reserved.</p>
              <div className="crafted-text">
                Crafted with ❤️ by <span className="crafted-classcom">ClassCom.</span>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
