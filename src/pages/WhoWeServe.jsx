import React from 'react';
import { Link } from 'react-router-dom';

const WhoWeServe = () => {
  const personas = [
    {
      title: "The Business Owner",
      desc: "You've built something significant. Now you need a strategy to protect it, grow it, and eventually exit on your terms.",
      points: ["Exit Planning", "Tax Optimization", "Risk Management"]
    },
    {
      title: "The Corporate Executive",
      desc: "High income brings high complexity. We help you manage stock options, deferred compensation, and tax exposure.",
      points: ["Stock Option Analysis", "Deferred Comp", "Diversification"]
    },
    {
      title: "The Pre-Retiree",
      desc: "You're within 10 years of the next chapter. It's time to shift from accumulation to distribution and preservation.",
      points: ["Income Planning", "Social Security", "Healthcare Costs"]
    }
  ];

  return (
    <div className="page-content">
      <section className="page-hero">
        <div className="container">
          <h1 className="animate-fade-in">Who We Serve</h1>
          <p className="lead animate-fade-in" style={{ animationDelay: '0.2s' }}>
            We work best with those who demand excellence and value transparency.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="personas-grid">
            {personas.map((persona, idx) => (
              <div
                key={idx}
                className="glass-card persona-card animate-fade-in"
                style={{ animationDelay: `${0.2 * (idx + 1)}s` }}
              >
                <h3>{persona.title}</h3>
                <p>{persona.desc}</p>
                <ul className="persona-points">
                  {persona.points.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section >

      <section className="section-padding text-center">
        <div className="container">
          <h2 className="animate-fade-in">Not sure where you fit?</h2>
          <p className="lead animate-fade-in" style={{ marginBottom: '3rem' }}>
            Take our assessment to see how we can help your specific situation.
          </p>
          <Link to="/" className="btn btn-primary animate-fade-in">
            Start Assessment
          </Link>
        </div>
      </section>

      <style>{`
        .page-hero {
          padding: 12rem 0 6rem;
          text-align: center;
          background: radial-gradient(circle at top center, var(--color-primary-light), var(--color-bg-dark));
        }
        .lead {
          font-size: 1.5rem;
          color: var(--color-text-muted);
          max-width: 800px;
          margin: 2rem auto 0;
        }
        .personas-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-md);
        }
        .persona-card {
          padding: var(--spacing-md);
          transition: var(--transition-fast);
        }
        .persona-card:hover {
          transform: translateY(-10px);
          border-color: var(--color-accent);
        }
        .persona-card h3 {
          color: var(--color-accent);
          margin-bottom: 1.5rem;
          font-size: 1.8rem;
        }
        .persona-card p {
          margin-bottom: 2rem;
          color: var(--color-text-main);
        }
        .persona-points {
          list-style: none;
          padding: 0;
        }
        .persona-points li {
          padding: 0.5rem 0;
          border-top: 1px solid rgba(255,255,255,0.05);
          color: var(--color-text-muted);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      `}</style>
    </div >
  );
};

export default WhoWeServe;
