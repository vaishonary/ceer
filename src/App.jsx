import React from 'react';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="minimalist-layout">
      {/* Subtle Circular Background Components */}
      <div className="bg-circles">
        <div className="circle c1"></div>
        <div className="circle c2"></div>
        <div className="circle c3"></div>
        <div className="circle c4"></div>
      </div>

      {/* Ultra-Minimal Navigation */}
      <nav className="minimal-nav">
        <a href="/" className="logo-minimal">
          <div className="logo-text">
            <span>CENTRE FOR</span>
            <span>ENGINEERING</span>
            <span>EDUCATION RESEARCH</span>
          </div>
          <div className="logo-dot">CEER</div>
        </a>

        <div className="nav-center">
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#epics">EPICS</a>
          <a href="#courses">Courses</a>
        </div>

        <div className="nav-right">
          <button className="nav-cta">Collaborate</button>
        </div>
      </nav>

      {/* Clean, Centered Hero Content */}
      <main className="hero-center">
        <motion.div 
          className="hero-text-wrapper"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} /* Premium spring curve */
        >
          <div className="eyebrow">
            <span className="line"></span>
            WELCOME TO CEER PLATFORM
            <span className="line"></span>
          </div>
          
          <h1 className="display-title">
            Empowering the <br />
            <span className="text-cyan">Dynamic Needs</span> <br />
            of Society
          </h1>

          <p className="hero-description">
            An experiential learning platform driving engineering education through project-based innovation and global pedagogies.
          </p>

          <div className="action-row">
            <button className="btn-solid">Explore Programs</button>
            <button className="btn-outline">Our Vision</button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default App;
