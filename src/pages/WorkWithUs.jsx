import React from 'react';

const WorkWithUs = () => {
    return (
        <div className="page-content">
            <section className="page-hero">
                <div className="container">
                    <h1 className="animate-fade-in">Work With Us</h1>
                    <p className="lead animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        Ready to take control of your financial future? Let's start the conversation.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className="contact-wrapper glass-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
                        <div className="contact-info">
                            <h2>Get in Touch</h2>
                            <p>
                                We are currently accepting new clients on a limited basis.
                                Please fill out the form or contact us directly.
                            </p>

                            <div className="info-item">
                                <h4>Email</h4>
                                <p>hello@capablewealth.com</p>
                            </div>
                            <div className="info-item">
                                <h4>Phone</h4>
                                <p>(555) 123-4567</p>
                            </div>
                            <div className="info-item">
                                <h4>Office</h4>
                                <p>123 Financial District Blvd<br />New York, NY 10005</p>
                            </div>
                        </div>

                        <div className="contact-form">
                            <form onSubmit={(e) => e.preventDefault()}>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" placeholder="Your Name" />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" placeholder="email@example.com" />
                                </div>
                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea rows="4" placeholder="How can we help?"></textarea>
                                </div>
                                <button className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                            </form>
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
        .contact-wrapper {
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
        }
        .contact-info {
          padding: var(--spacing-lg);
          background: rgba(255,255,255,0.02);
          border-right: 1px solid rgba(255,255,255,0.05);
        }
        .contact-form {
          padding: var(--spacing-lg);
        }
        .info-item {
          margin-top: 2rem;
        }
        .info-item h4 {
          color: var(--color-accent);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          color: var(--color-text-muted);
        }
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1rem;
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 4px;
          color: white;
          font-family: var(--font-body);
        }
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--color-accent);
          outline: none;
        }
        @media (max-width: 768px) {
          .contact-wrapper {
            grid-template-columns: 1fr;
          }
          .contact-info {
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.05);
          }
        }
      `}</style>
        </div>
    );
};

export default WorkWithUs;
