import React from 'react';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="blank-page">
      {/* Background circles pushed deep into the corners */}
      <div className="bg-circle top-left"></div>
      <div className="bg-circle bottom-right"></div>
      
      {/* New Enhancing Background Shapes */}
      <div className="shape floating-square"></div>
      <div className="shape dots-pattern"></div>
      <div className="shape glowing-orb"></div>
      
      {/* Central Cursive Welcome */}
      <main className="welcome-container">
        <motion.h1 
          className="welcome-text"
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Welcome!
        </motion.h1>
      </main>

      {/* Built Logo at Bottom Left */}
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
  );
}

export default App;
