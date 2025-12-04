import React from 'react';

const About = () => {
    return (
        <div className="page-content">
            <section className="page-hero">
                <div className="container">
                    <h1 className="animate-fade-in">Our Philosophy</h1>
                    <p className="lead animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        Wealth management is not just about numbers. It's about values, vision, and the legacy you leave behind.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className="grid-2-col">
                        <div className="glass-card p-lg animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            <h2>The Capable Standard</h2>
                            <p>
                                We believe that true wealth is the freedom to live life on your own terms.
                                Our approach combines sophisticated financial modeling with a deep understanding of human behavior.
                            </p>
                            <p>
                                We don't just manage assets; we steward futures. We ask the hard questions
                                and provide the honest answers that others won't.
                            </p>
                        </div>
                        <div className="image-placeholder animate-fade-in" style={{ animationDelay: '0.6s' }}>
                            {/* Placeholder for a high-quality team or office image */}
                            <div className="placeholder-text">Team / Office Image</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-darker">
                <div className="container text-center">
                    <h2 className="animate-fade-in">Our Values</h2>
                    <div className="values-grid">
                        <div className="value-item glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <h3>Integrity</h3>
                            <p>Uncompromising honesty in every interaction.</p>
                        </div>
                        <div className="value-item glass-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            <h3>Clarity</h3>
                            <p>Making the complex simple and actionable.</p>
                        </div>
                        <div className="value-item glass-card animate-fade-in" style={{ animationDelay: '0.6s' }}>
                            <h3>Impact</h3>
                            <p>Focusing on results that matter to your life.</p>
                        </div>
                    </div>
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
        .grid-2-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-lg);
          align-items: center;
        }
        .p-lg {
          padding: var(--spacing-md);
        }
        .image-placeholder {
          background: var(--color-primary-light);
          height: 400px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .placeholder-text {
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.2em;
        }
        .bg-darker {
          background: rgba(0,0,0,0.2);
        }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-md);
          margin-top: var(--spacing-lg);
        }
        .value-item {
          padding: var(--spacing-md);
          transition: var(--transition-fast);
        }
        .value-item:hover {
          transform: translateY(-5px);
          border-color: var(--color-accent);
        }
        .value-item h3 {
          color: var(--color-accent);
          margin-bottom: 1rem;
        }
        @media (max-width: 768px) {
          .grid-2-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
};

export default About;
