import React from 'react';
import { motion } from 'framer-motion';

function App() {
  // Custom buttery-smooth easing curve for a premium, Apple-like feel
  const smoothEase = [0.22, 1, 0.36, 1];
  
  return (
    <div className="blank-page">
      {/* Background circles with massive diagonal sweeps */}
      <motion.div 
        className="bg-circle top-left"
        initial={{ scale: 0.2, x: -200, y: -200, opacity: 0 }}
        animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 2, ease: smoothEase }}
      ></motion.div>
      <motion.div 
        className="bg-circle bottom-right"
        initial={{ scale: 0.2, x: 200, y: 200, opacity: 0 }}
        animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 2, ease: smoothEase, delay: 0.2 }}
      ></motion.div>
      
      {/* Floating Shapes with entirely different entrance personalities */}
      <motion.div 
        className="shape floating-square"
        initial={{ opacity: 0, scale: 0, rotate: 180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, type: "spring", bounce: 0.6, delay: 0.8 }}
      ></motion.div>
      <motion.div 
        className="shape dots-pattern"
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
      ></motion.div>
      <motion.div 
        className="shape glowing-orb"
        initial={{ opacity: 0, scale: 3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease: smoothEase, delay: 0.4 }}
      ></motion.div>
      
      {/* Central Cursive Welcome with elegant sweeping blur-reveal */}
      <main className="welcome-container">
        <motion.h1 
          className="welcome-text"
          initial={{ opacity: 0, y: 100, rotate: 15, filter: 'blur(15px)', scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotate: -3, filter: 'blur(0px)', scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
        >
          Welcome!
        </motion.h1>
      </main>

      {/* Built Logo with deeply staggered line reveals and a popping circle */}
      <div className="bottom-left-logo">
        <div className="logo-text-stack">
          <motion.span 
            className="line-cf"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: smoothEase, delay: 1.6 }}
          >
            CENTRE FOR
          </motion.span>
          <motion.span 
            className="line-eng"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: smoothEase, delay: 1.7 }}
          >
            ENGINEERING
          </motion.span>
          <motion.span 
            className="line-er"
            initial={{ opacity: 0, x: -80, scaleX: 0.85 }}
            animate={{ opacity: 1, x: 0, scaleX: 0.85 }}
            transition={{ duration: 1.2, ease: smoothEase, delay: 1.8 }}
          >
            EDUCATION RESEARCH
          </motion.span>
        </div>
        <motion.div 
          className="logo-circle-ceer"
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, type: "spring", bounce: 0.5, delay: 2.0 }}
        >
          CEER
        </motion.div>
      </div>
    </div>
  );
}

export default App;
