import React, { useRef } from 'react';
import Hero from '../components/Hero';
import AssessmentFunnel from '../components/AssessmentFunnel';
import { Link } from 'react-router-dom';

const Home = () => {
    const assessmentRef = useRef(null);

    const scrollToAssessment = () => {
        assessmentRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <Hero onStart={scrollToAssessment} />

            <section ref={assessmentRef} className="section-padding bg-dark">
                <div className="container text-center mb-lg">
                    <h2 className="animate-fade-in">Discover Your Financial Standing</h2>
                    <p className="lead animate-fade-in" style={{ animationDelay: '0.2s', maxWidth: '700px', margin: '1rem auto' }}>
                        In a world of noise, we provide signal. Take our 2-minute assessment to identify gaps in your wealth strategy.
                    </p>
                </div>
                <AssessmentFunnel />
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className="glass-card p-lg text-center animate-fade-in">
                        <h2>Ready for a deeper conversation?</h2>
                        <p className="mb-md">Skip the assessment and speak directly with a wealth advisor.</p>
                        <Link to="/work-with-us" className="btn btn-outline">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

            <style>{`
        .bg-dark {
          background: linear-gradient(to bottom, var(--color-bg-dark), var(--color-primary-light));
        }
        .mb-lg { margin-bottom: var(--spacing-lg); }
        .mb-md { margin-bottom: var(--spacing-md); }
        .p-lg { padding: var(--spacing-lg) var(--spacing-md); }
        .lead {
          font-size: 1.2rem;
          color: var(--color-text-muted);
        }
      `}</style>
        </>
    );
};

export default Home;
