import React from 'react';
import { motion } from 'framer-motion';

function App() {
  const smoothEase = [0.16, 1, 0.3, 1];

  return (
    <div className="editorial-landing-container">
      
      {/* Background Orbs */}
      <div className="ambient-background">
        <motion.div 
          className="orb orb-1"
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        />
        <motion.div 
          className="orb orb-2"
          animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        />
        <motion.div 
          className="orb orb-3"
          animate={{ x: [0, 40, 0], y: [0, 60, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        />
      </div>

      {/* Subtle Corner Logos */}
      <div className="corner-logo top-left">
        <div className="mini-ceer-text">CENTRE FOR ENGINEERING<br/>EDUCATION RESEARCH</div>
      </div>
      <div className="corner-logo top-right">
        <img src="/CMRCET.jpeg" alt="CMRCET" className="mini-cmrcet-logo" />
      </div>

      {/* Main Centered Content */}
      <main className="editorial-main-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: smoothEase }}
          className="content-wrapper"
        >
          <span className="editorial-version">VERSION V2.4.0</span>
          
          <h2 className="editorial-script-top">Welcome to</h2>
          
          <h1 className="editorial-massive-title">
            CEER<span className="dot-accent">.</span>
          </h1>
          
          <div className="editorial-script-bottom-wrapper">
            <span className="editorial-line-left"></span>
            <h2 className="editorial-script-bottom">for engineering & research</h2>
            <span className="editorial-line-right"></span>
          </div>

          <p className="editorial-description">
            Where design meets academic precision.<br/>
            Effortless dynamics. Seamless flow.
          </p>

          <button className="editorial-btn">
            GET STARTED
          </button>
        </motion.div>
      </main>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <span className="scroll-text">SCROLL</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>

    </div>
  );
}

export default App;
