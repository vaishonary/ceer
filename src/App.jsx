import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

function App() {
  const smoothEase = [0.16, 1, 0.3, 1];

  return (
    <div className="pinned-landing-container">
      {/* Very subtle background gradient/pattern */}
      <div className="soft-bg-gradient"></div>

      {/* Clean Top Navigation */}
      <nav className="clean-top-nav">
        <div className="nav-left">
          <div className="brand-logo-ceer-clean">
            <div className="logo-text-stack">
              <span className="line-cf">CENTRE FOR</span>
              <span className="line-eng">ENGINEERING</span>
              <span className="line-er">EDUCATION RESEARCH</span>
            </div>
            <div className="logo-circle-ceer">CEER</div>
          </div>
        </div>

        <div className="nav-center">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">Platform</a>
          <a href="#" className="nav-link">Educators</a>
          <a href="#" className="nav-link">About</a>
        </div>

        <div className="nav-right">
          <img src="/CMRCET.jpeg" alt="CMRCET Logo" className="brand-logo-cmr-clean" />
        </div>
      </nav>

      {/* Main Pinned Hero Section */}
      <main className="soft-hero-main">
        <div className="soft-hero-grid">
          
          {/* Left Column: Text Content */}
          <div className="hero-text-content">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: smoothEase }}
            >
              <div className="soft-badge">
                <Sparkles size={14} className="icon-blue" />
                <span>Department of Innovation</span>
              </div>

              <h1 className="soft-headline">
                CEER - Center for<br/>
                Engineering Education<br/>
                and <span className="text-blue">Research</span>.
              </h1>

              <p className="soft-paragraph">
                Established in the year 2018 with a goal of training the students to meet the dynamic needs of the society. CEER provides a platform for students through experiential learning, project based learning and service based learning through EPICS.
              </p>

              <div className="soft-buttons">
                <button className="btn-solid">
                  Explore Platform
                  <ArrowRight size={16} />
                </button>
                <button className="btn-outline">
                  Watch Video
                  <Play size={16} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating Soft Cards (Lattice Style) */}
          <div className="hero-visual-content">
            <motion.div
              className="floating-cards-wrapper"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: smoothEase, delay: 0.2 }}
            >
              {/* Main Background Soft Card */}
              <div className="soft-card-main">
                <img src="/college.webp" alt="Campus" className="card-img" />
                <div className="card-label">
                  <span className="label-title">Main Campus Hub</span>
                  <span className="label-subtitle">CMRCET Engineering</span>
                </div>
              </div>

              {/* Overlapping Smaller Card */}
              <motion.div 
                className="soft-card-overlay"
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              >
                <img src="/college2.webp" alt="Innovation" className="card-img" />
                <div className="card-label small">
                  <span className="label-title">CEER Innovation</span>
                </div>
              </motion.div>

              {/* Floating Stat Pill */}
              <motion.div 
                className="soft-stat-pill"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              >
                <div className="avatar-stack">
                  <div className="avatar-mini av-1"></div>
                  <div className="avatar-mini av-2"></div>
                  <div className="avatar-mini av-3"></div>
                </div>
                <span>500+ Innovators</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
