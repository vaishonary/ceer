import React from 'react';

function App() {
  return (
    <div className="blank-page">
      {/* Background circles pushed deep into the corners */}
      <div className="bg-circle top-left"></div>
      <div className="bg-circle bottom-right"></div>
      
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
