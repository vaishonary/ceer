import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Compass, Layers, Shield, Sparkles, LogIn, Users, GraduationCap } from 'lucide-react';

function App() {
  const smoothEase = [0.16, 1, 0.3, 1];

  return (
    <div className="portfolio-container">
      {/* Blueprint Grid Background */}
      <div className="grid-overlay"></div>
      
      {/* Giant watermark letter "C" in the background for 3D depth */}
      <div className="background-watermark">C</div>

      {/* Floating Dark Capsule Navbar (From Samantha William & Prodmast reference) */}
      <motion.nav 
        className="floating-nav-capsule"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: smoothEase }}
      >
        <div className="nav-brand-group">
          {/* Scaled CEER Logo (Perfect alignment) */}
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

        <div className="nav-links-group">
          <a href="#courses" className="nav-link-item">Courses</a>
          <a href="#about" className="nav-link-item">Manifesto</a>
        </div>

        <div className="nav-actions-group">
          <button className="nav-btn-text">
            <LogIn size={14} />
            <span>Login</span>
          </button>
          <button className="nav-btn-primary">
            <span>Register</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </motion.nav>

      {/* Main Container */}
      <main className="portfolio-main">
        
        {/* Hero Section */}
        <section className="hero-custom-section">
          <div className="hero-custom-grid">
            
            {/* Left Column: Hand-drawn & Bold Typography */}
            <div className="hero-content-column">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, ease: smoothEase, delay: 0.15 }}
              >
                <div className="hero-department-badge">
                  <Sparkles size={12} className="badge-sparkle-icon" />
                  <span>CMRCET Department of Innovation</span>
                </div>

                <h1 className="hero-headline">
                  The Center for <br />
                  Engineering <br />
                  <span className="highlight-word-container">
                    Education
                    <svg className="handdrawn-line" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0,7 C30,2 70,2 100,7" stroke="#009FE3" strokeWidth="4" fill="none" strokeLinecap="round" />
                    </svg>
                  </span> & Research
                </h1>

                <p className="hero-paragraph">
                  Established in 2018 with a goal of training students to meet the dynamic needs of society. CEER provides a platform through experiential, project-based, and service-based learning. Under our umbrella, freshman students transition into creators, engineers, and social innovators.
                </p>

                <div className="hero-buttons-group">
                  <a href="#courses" className="pill-btn-dark">
                    <span>Explore Courses</span>
                    <ArrowRight size={16} />
                  </a>
                  <a href="#about" className="pill-btn-outline">
                    <span>Our Mission</span>
                  </a>
                </div>

                {/* IUCEE Collab Section (Clause style badge) */}
                <div className="collab-badge-box">
                  <div className="collab-avatars">
                    <div className="avatar av-1"><GraduationCap size={14} /></div>
                    <div className="avatar av-2"><Compass size={14} /></div>
                    <div className="avatar av-3"><Users size={14} /></div>
                  </div>
                  <div className="collab-text">
                    <span className="collab-lbl">GLOBAL COLLABORATION</span>
                    <span className="collab-name">Indo Universal Collaboration for Engineering Education (IUCEE)</span>
                  </div>
                </div>

              </motion.div>
            </div>

            {/* Right Column: 3D Collage with Overlapping Circles & Shapes (WonderKids + Samantha William style) */}
            <div className="hero-visual-column">
              <motion.div
                className="custom-visual-wrapper"
                initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.4, ease: smoothEase, delay: 0.3 }}
              >
                {/* Main Image in clean, thick-bordered card */}
                <div className="visual-card-main">
                  <img src="/college.webp" alt="CMRCET Campus" className="main-collage-img" />
                  <div className="visual-card-label">CMRCET Campus Hub</div>
                </div>

                {/* Overlapping circular image with dashed border (WonderKids & Clause reference) */}
                <div className="visual-circle-offset">
                  <div className="circle-border-dashed"></div>
                  <img src="/college2.webp" alt="CEER Innovation" className="offset-circle-img" />
                </div>

                {/* Abstract Handdrawn Arrow indicating motion/process */}
                <div className="handdrawn-arrow-indicator">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                    <path d="M10,10 Q35,5 45,35 M45,35 L38,30 M45,35 L48,25" stroke="#009FE3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Stat Pill */}
                <div className="visual-floating-badge">
                  <span className="stat-num">Est.</span>
                  <span className="stat-text">2018</span>
                </div>
              </motion.div>
            </div>

          </div>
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
