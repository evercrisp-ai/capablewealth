import React from 'react';

const Hero = ({ onStart }) => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <h1 className="animate-fade-in">
          Wealth Management <br />
          <span className="text-accent">Redefined.</span>
        </h1>
        <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Honest guidance for your financial future.
          Discover where you stand today.
        </p>
        <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <button onClick={onStart} className="btn btn-primary">
            Start Your Assessment
          </button>
        </div>
      </div>

      <style>{`
        .hero {
          height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          background: url('/hero-bg.jpg'); /* Placeholder */
          background-size: cover;
          background-position: center;
          overflow: hidden;
        }
        
        /* Fallback / Gradient Background */
        .hero {
          background: radial-gradient(circle at center, #1e293b 0%, #0f172a 100%);
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(5, 9, 17, 0.6);
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .hero-content h1 {
          margin-bottom: var(--spacing-md);
          font-weight: 400;
          letter-spacing: -0.02em;
        }

        .text-accent {
          color: var(--color-accent);
          font-style: italic;
          font-family: var(--font-heading);
        }

        .hero-subtitle {
          font-size: 1.2rem;
          margin-bottom: var(--spacing-lg);
          color: var(--color-text-muted);
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 3rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
