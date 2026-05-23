import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Compass, Layers, Shield, Sparkles, LogIn, Users, GraduationCap } from 'lucide-react';

function App() {
  const smoothEase = [0.16, 1, 0.3, 1];

  return (
    <div className="portfolio-container hero-bg-image">
      {/* Floating Glassmorphic Navbar */}
      <motion.nav 
        className="glass-nav"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: smoothEase }}
      >
        <div className="nav-brand-group">
          {/* Scaled CEER Logo */}
          <div className="brand-logo-ceer">
            <div className="logo-text-stack">
              <span className="line-cf">CENTRE FOR</span>
              <span className="line-eng">ENGINEERING</span>
              <span className="line-er">EDUCATION RESEARCH</span>
            </div>
            <div className="logo-circle-ceer">CEER</div>
          </div>
          
          <div className="brand-separator"></div>
          
          {/* CMRCET Logo */}
          <img src="/CMRCET.jpeg" alt="CMRCET" className="brand-logo-cmr" />
        </div>

        <div className="nav-actions-group">
          <a href="#courses" className="nav-link-item">Courses</a>
          <a href="#about" className="nav-link-item">Manifesto</a>
        </div>
      </motion.nav>

      {/* Main Container */}
      <main className="portfolio-main glass-hero-main">
        
        {/* Glassmorphic Hero Section */}
        <section className="glass-hero-section">
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: smoothEase, delay: 0.2 }}
          >
            <div className="hero-department-badge glass-badge">
              <Sparkles size={12} />
              <span>CMRCET Department of Innovation</span>
            </div>

            <h1 className="glass-headline">
              CEER - Center for <br/>
              Engineering Education <br/>
              and Research
            </h1>

            <p className="glass-paragraph">
              CEER has been established in the year 2018 with a goal of training the students to meet the dynamic needs of the society. CEER provides a platform for students through experiential learning, project based learning and service based learning through EPICS. CEER has extended its wings to engineering educators through certification programs and teaching and learning pedagogies.
            </p>

            <div className="glass-buttons-group">
              <a href="#courses" className="glass-btn-primary">
                <span>Explore Courses</span>
                <ArrowRight size={16} />
              </a>
              <a href="#about" className="glass-btn-outline">
                <span>Our Mission</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* Section: Courses (Detailed pathways with index-card styling) */}
        <section id="courses" className="courses-custom-section">
          <div className="courses-header-block">
            <span className="section-index-num">01 / CURRICULUM</span>
            <h2 className="courses-title">Core Engineering Pathways</h2>
            <p className="courses-subtitle">
              CEER offers high-impact courses from the 1st semester to the 4th semester, bridging academic exploration and community engineering.
            </p>
          </div>

          <div className="courses-custom-grid">
            
            {/* EEP Course */}
            <motion.div 
              className="pathway-card eep-accent"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="card-header-meta">
                <span className="course-code">EEP // 101</span>
                <span className="sem-span">Sem I & II</span>
              </div>
              <div className="card-main-title">
                <div className="card-icon-box"><Compass size={18} /></div>
                <h3>Engineering Exploration & Practice</h3>
              </div>
              <p className="card-description">
                A hands-on, multi-disciplinary course engaging freshmen students in core engineering design, prototyping, basic electronics, and project management standard practices.
              </p>
              <div className="card-topics">
                <span className="topic-chip">Prototyping</span>
                <span className="topic-chip">Electronics</span>
                <span className="topic-chip">Design Practicum</span>
              </div>
              <div className="card-action-bar">
                <span>View Course Curriculum</span>
                <ChevronRight size={14} />
              </div>
            </motion.div>

            {/* ISI Course */}
            <motion.div 
              className="pathway-card isi-accent featured-pathway-card"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="card-header-meta">
                <span className="course-code">ISI // 102</span>
                <span className="sem-span">Sem I & II</span>
              </div>
              <div className="card-main-title">
                <div className="card-icon-box"><Layers size={18} /></div>
                <h3>Introduction to Social Innovation</h3>
              </div>
              <p className="card-description">
                Aligning design thinking and engineering innovation with local communities. Students learn to discover real societal issues and prototype creative products to solve them.
              </p>
              <div className="card-topics">
                <span className="topic-chip">Design Thinking</span>
                <span className="topic-chip">Social Prototyping</span>
                <span className="topic-chip">Human-Centric Design</span>
              </div>
              <div className="card-action-bar">
                <span>View Course Curriculum</span>
                <ChevronRight size={14} />
              </div>
            </motion.div>

            {/* SIP Course */}
            <motion.div 
              className="pathway-card sip-accent"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="card-header-meta">
                <span className="course-code">SIP // 201</span>
                <span className="sem-span">Sem III & IV</span>
              </div>
              <div className="card-main-title">
                <div className="card-icon-box"><Shield size={18} /></div>
                <h3>Social Innovation in Practice</h3>
              </div>
              <p className="card-description">
                Service-based learning executed through the EPICS framework. Freshman and sophomore students finalize, build, and deploy actual engineering solutions into society.
              </p>
              <div className="card-topics">
                <span className="topic-chip">EPICS Integration</span>
                <span className="topic-chip">Field Deployment</span>
                <span className="topic-chip">Service-Learning</span>
              </div>
              <div className="card-action-bar">
                <span>View Course Curriculum</span>
                <ChevronRight size={14} />
              </div>
            </motion.div>

          </div>
        </section>

        {/* Section: Manifesto (Vision & Mission in sleek editorial panels) */}
        <section id="about" className="manifesto-custom-section">
          <div className="manifesto-header-block">
            <span className="section-index-num">02 / MANIFESTO</span>
            <h2 className="manifesto-title">Our Vision & Mission</h2>
          </div>

          <div className="manifesto-custom-grid">
            
            {/* Vision Card */}
            <motion.div 
              className="manifesto-panel vision-panel"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="panel-marker">// VISION</span>
              <h3>Global Impact</h3>
              <p>
                To empower the students into a globally challenged and socially recognized platform by promoting innovations and research in the field of engineering.
              </p>
            </motion.div>

            {/* Mission Card */}
            <motion.div 
              className="manifesto-panel mission-panel"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="panel-marker">// MISSION</span>
              <h3>Unique Environment</h3>
              <p>
                To accomplish a unique learning environment for innovation and creativity through experiential learning that moulds the students to excel in the multidisciplinary facet of engineering.
              </p>
            </motion.div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="portfolio-footer">
        <div className="footer-content-inner">
          <div className="footer-left-group">
            <span className="copyright">&copy; {new Date().getFullYear()} CMR College of Engineering & Technology. All rights reserved.</span>
          </div>
          <div className="footer-right-group">
            <span className="dept-tag">CEER (Centre for Engineering Education Research)</span>
            <div className="status-indicator">
              <span>Ready for Deployment</span>
              <div className="pulse-green-dot"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
