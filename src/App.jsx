import React from 'react';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="blank-page">
      {/* Background circles with smooth entry animations */}
      <motion.div 
        className="bg-circle top-left"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      ></motion.div>
      <motion.div 
        className="bg-circle bottom-right"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
      ></motion.div>
      
      {/* Floating Shapes with staggered entry animations */}
      <motion.div 
        className="shape floating-square"
        initial={{ opacity: 0, rotate: -45, y: -20 }}
        animate={{ opacity: 1, rotate: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      ></motion.div>
      <motion.div 
        className="shape dots-pattern"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      ></motion.div>
      <motion.div 
        className="shape glowing-orb"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
      ></motion.div>
      
      {/* Central Cursive Welcome with spring animation */}
      <main className="welcome-container">
        <motion.h1 
          className="welcome-text"
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, type: "spring", bounce: 0.3, delay: 0.4 }}
        >
          Welcome!
        </motion.h1>
      </main>

      {/* Built Logo with slide-in animation */}
      <motion.div 
        className="bottom-left-logo"
        initial={{ opacity: 0, x: -40, y: 40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
      >
        <div className="logo-text-stack">
          <span className="line-cf">CENTRE FOR</span>
          <span className="line-eng">ENGINEERING</span>
          <span className="line-er">EDUCATION RESEARCH</span>
        </div>
        <div className="logo-circle-ceer">
          CEER
        </div>
      </motion.div>
    </div>
  );
}

export default App;
