import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Database, Globe, Code } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <motion.div 
        className="glass-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <Rocket size={48} color="#818cf8" style={{ marginBottom: '1.5rem', margin: '0 auto' }} />
        </motion.div>
        
        <h1 className="header-title">Ready for Launch</h1>
        <p className="header-subtitle">
          Your modern web application is initialized. Built with React, Vite, Framer Motion, and pre-configured for Firebase and Vercel.
        </p>

        <button className="action-btn">
          <Code size={20} />
          Start Building
        </button>

        <div className="features-grid">
          <div className="feature-item">
            <Database className="feature-icon" size={20} />
            <span>Firebase Ready</span>
          </div>
          <div className="feature-item">
            <Globe className="feature-icon" size={20} />
            <span>Vercel Deployable</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
