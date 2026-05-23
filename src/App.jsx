import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, BarChart3, Users, ArrowRight } from 'lucide-react';

function App() {
  const smoothEase = [0.16, 1, 0.3, 1];

  return (
    <>
      <div className="vibrant-split-container">
        {/* Top Navigation */}
        <header className="split-nav">
          <div className="nav-brand">
            <div className="logo-pill">
              <img src="/CMRCET.jpeg" alt="CMRCET Logo" className="cmrcet-logo-nav" />
              <div className="logo-divider"></div>
              <img src="/ceer.png" alt="CEER Logo" className="ceer-logo" />
            </div>
          </div>
          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#">Platform</a>
            <a href="#">Educators</a>
            <a href="#">About</a>
          </div>
          <div className="nav-action">
            <button className="btn-nav-login">Sign In</button>
            <button className="btn-nav-signup">
              Register Now <ArrowRight size={16} className="btn-arrow" />
            </button>
          </div>
        </header>

        {/* Main Split Content */}
        <main className="split-main">

          {/* Left Side: Dark Text Area */}
          <div className="split-left">
            <motion.div
              className="left-content-wrapper"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: smoothEase }}
            >
              <span className="welcome-text">Welcome!</span>
              <div className="left-subtitle">CENTER FOR ENGINEERING EDUCATION & RESEARCH</div>
              <h1 className="split-headline">
                <span className="text-blue">Dynamic</span> learning.<br />
                <span className="text-outline">Experiential</span><br />
                <span className="text-gradient">projects.</span>
              </h1>

              <p className="split-description">
                CEER has been established in the year 2018 with a goal of training the students to meet the dynamic needs of the society. CEER provides a platform for students through experiential learning, project based learning and service based learning through EPICS. CEER has extended its wings to engineering educators through certification programs and teaching and learning pedagogies.
              </p>
            </motion.div>
            {/* Left Side Lines (Outside) */}
            <div className="decorative-border-lines left-lines">
              <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line dark-stroke l-a">
                <polyline points="100,0 40,150 85,250 30,550 95,650 45,850 100,1000" />
              </svg>
              <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line dark-stroke l-b">
                <polyline points="100,0 70,100 60,300 60,500 70,700 70,900 100,1000" />
              </svg>
            </div>
          </div>

          {/* Right Side: Vibrant Mesh & Glass UI */}
          <div className="split-right">
            {/* Decorative Topographic Lines mimicking the border shape (Intersecting) */}
            <div className="decorative-border-lines right-lines">
              <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l1">
                <polyline points="100,0 50,100 80,300 40,500 90,700 50,900 100,1000" />
              </svg>
              <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l2">
                <polyline points="100,0 30,100 90,300 20,500 100,700 30,900 100,1000" />
              </svg>
              <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l3">
                <polyline points="100,0 70,100 60,300 60,500 70,700 70,900 100,1000" />
              </svg>
              <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="wavy-line light-stroke l4">
                <polyline points="100,0 40,150 85,250 30,550 95,650 45,850 100,1000" />
              </svg>
            </div>

          </div>
        </main>
      </div>

      {/* Stats and CTA Section */}
      <section className="stats-banner-section">
        <div className="split-cta-group">
          <button className="btn-get-app-large primary">Explore Programs</button>
          <button className="btn-get-app-large outline">Watch Video</button>
        </div>
        <div className="split-stats">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Innovators</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>20+</h3>
            <p>Projects</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Experiential</p>
          </div>
        </div>
      </section >
    </>
  );
}

export default App;
