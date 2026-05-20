import React from 'react';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="app-wrapper">
      <div className="hero-card">

        {/* Massive Animated Background Blobs */}
        <div className="bg-massive-blob bg-blob-1"></div>
        <div className="bg-massive-blob bg-blob-2"></div>

        {/* Navigation */}
        <nav className="navbar">
          {/* Empty left side of navbar to satisfy 'remove CEER text from header' */}
          <div className="empty-logo"></div>

          <div className="nav-links">
            <a href="#programs">Programs</a>
            <a href="#epics">EPICS</a>
            <a href="#courses">Courses</a>
            <a href="#collaborations">Collaborations</a>
          </div>

          <button className="menu-btn">
            <span></span>
            <span></span>
          </button>
        </nav>

        {/* Floating Background Cubes */}
        <motion.div
          className="floating-cube cube-1"
          animate={{ y: [0, -20, 0], rotate: [25, 35, 25] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="floating-cube cube-2"
          animate={{ y: [0, 15, 0], rotate: [-15, -5, -15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="floating-cube cube-3"
          animate={{ y: [0, -10, 0], rotate: [45, 60, 45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        {/* Center Content */}
        <div className="hero-content">
          <motion.span
            className="subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Welcome to CEER Platform
          </motion.span>

          <motion.h1
            className="title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Empowering<br />Dynamic Needs
          </motion.h1>

          <motion.button
            className="primary-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
          >
            Explore Programs
          </motion.button>
        </div>

        {/* Left Organic Blob */}
        <motion.div
          className="image-blob-container blob-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="inner-purple-blob inner-1"></div>
          <div className="blob-bg shape-1">
            <div className="placeholder-image">
              <div className="icon-dot"></div>
              <div className="icon-wave"></div>
            </div>
          </div>
        </motion.div>

        {/* Right Organic Blob */}
        <motion.div
          className="image-blob-container blob-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="inner-purple-blob inner-2"></div>
          <div className="blob-bg shape-2">
            <div className="placeholder-image">
              <div className="icon-dot"></div>
              <div className="icon-wave"></div>
            </div>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="decoration star"></div>
        <div className="decoration squiggle"></div>

        {/* Enlarged Bottom-Left Custom Built Logo */}
        <div className="bottom-left-logo">
          <div className="logo-text-stack">
            <span className="line-cf">CENTRE FOR</span>
            <span className="line-eng">ENGINEERING</span>
            <span className="line-er">EDUCATION RESEARCH</span>
          </div>
          <div className="logo-circle-ceer">
            CEER
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
