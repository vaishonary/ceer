import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, BarChart3, Users } from 'lucide-react';

function App() {
  const smoothEase = [0.16, 1, 0.3, 1];

  return (
    <div className="vibrant-split-container">
      {/* Top Navigation */}
      <header className="split-nav">
        <div className="nav-brand">
          <img src="/ceer.png" alt="CEER Logo" className="ceer-logo" />
        </div>
        <div className="nav-links">
          <a href="#">Features</a>
          <a href="#">Updates</a>
          <a href="#">Community</a>
        </div>
        <div className="nav-action">
          <button className="btn-get-app">Get Started</button>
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
            <h1 className="split-headline">
              <span className="text-blue">Empower</span> your<br/>
              learning. <span className="text-outline">Innovate</span><br/>
              <span className="text-gradient">your future.</span>
            </h1>
            
            <p className="split-description">
              Open a free account in minutes right from your phone, and dive into experiential learning and engineering research.
            </p>

            <div className="split-cta-group">
              <div className="email-input-group">
                <input type="email" placeholder="Enter your email" className="email-input" />
                <button className="btn-get-app-large">Get Started</button>
              </div>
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
          </motion.div>
        </div>

        {/* Right Side: Vibrant Mesh & Glass UI */}
        <div className="split-right">
          {/* Mesh Gradient Background */}
          <div className="mesh-gradient-bg"></div>
          
          <motion.div 
            className="glass-showcase"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: smoothEase, delay: 0.2 }}
          >
            {/* Floating Top Widget */}
            <motion.div 
              className="glass-widget top-widget"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <div className="widget-header">
                <span className="widget-title">Active Projects</span>
                <span className="widget-value text-green">+ 12</span>
              </div>
              <p className="widget-sub">This month</p>
            </motion.div>

            {/* Main Glass Card with Image */}
            <div className="glass-main-card">
              <div className="card-top-bar">
                <div className="user-info">
                  <div className="user-avatar">CR</div>
                  <span>Hello, Innovator 👋</span>
                </div>
              </div>
              
              <div className="card-image-container">
                <img src="/college.webp" alt="Campus" className="glass-image" />
                <div className="image-overlay">
                  <span className="overlay-tag">Main Campus</span>
                </div>
              </div>

              <div className="card-actions">
                <button className="action-btn blue"><Users size={18} /> Collaborate</button>
                <button className="action-btn orange"><Play size={18} /> Learn</button>
                <button className="action-btn light"><BarChart3 size={18} /> Track</button>
              </div>

              <div className="transactions-list">
                <p className="list-title">Recent Activity</p>
                <div className="list-item">
                  <div className="item-icon red"><CheckCircle size={16}/></div>
                  <div className="item-details">
                    <span>AI Workshop</span>
                    <small>Engineering</small>
                  </div>
                  <span className="item-status">Completed</span>
                </div>
                <div className="list-item">
                  <div className="item-icon green"><CheckCircle size={16}/></div>
                  <div className="item-details">
                    <span>Robotics Lab</span>
                    <small>Research</small>
                  </div>
                  <span className="item-status">In Progress</span>
                </div>
              </div>
            </div>

            {/* Floating Bottom Widget */}
            <motion.div 
              className="glass-widget bottom-widget"
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
            >
              <div className="chart-bars">
                <div className="bar b1"></div>
                <div className="bar b2"></div>
                <div className="bar b3"></div>
                <div className="bar b4 active"></div>
                <div className="bar b5"></div>
              </div>
              <span className="chart-label">Engagement</span>
            </motion.div>

          </motion.div>
        </div>

      </main>
    </div>
  );
}

export default App;
