import React, { useState, useEffect } from 'react';

const AssessmentFunnel = () => {
    const [step, setStep] = useState(0);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [answers, setAnswers] = useState({});

    const handleAnswer = (key, value) => {
        setAnswers(prev => ({ ...prev, [key]: value }));
        nextStep();
    };

    const nextStep = () => {
        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            startAnalysis();
        }
    };

    const startAnalysis = () => {
        setIsAnalyzing(true);
        // Simulate analysis time
        setTimeout(() => {
            setIsAnalyzing(false);
            setStep('results');
        }, 2500);
    };

    const questions = [
        {
            id: 'demographics',
            title: "Let's start with the basics.",
            subtitle: "What is your age range?",
            options: ["Under 30", "30 - 45", "46 - 60", "60+"]
        },
        {
            id: 'career',
            title: "Where are you in your career?",
            subtitle: "This helps us understand your income trajectory.",
            options: ["Early Career", "Mid-Level / Management", "Executive / Business Owner", "Retired"]
        },
        {
            id: 'assets',
            title: "What is your approximate net worth?",
            subtitle: "Including real estate, investments, and retirement accounts.",
            options: ["Under $500k", "$500k - $2M", "$2M - $5M", "$5M+"]
        },
        {
            id: 'goals',
            title: "What is your primary financial focus?",
            subtitle: "What keeps you up at night?",
            options: ["Wealth Growth", "Wealth Preservation", "Tax Optimization", "Legacy Planning"]
        }
    ];

    if (step === 'results') {
        return (
            <div className="assessment-container animate-fade-in">
                <div className="results-card">
                    <h2>Assessment Complete</h2>
                    <div className="score-display">
                        <span className="score-label">Opportunity Score</span>
                        <div className="score-circle">
                            <span>72</span>
                            <small>/ 100</small>
                        </div>
                    </div>

                    <div className="results-content">
                        <h3>We've identified key opportunities.</h3>
                        <p>
                            Based on your profile as a <strong>{answers.career}</strong> focusing on <strong>{answers.goals}</strong>,
                            there are likely gaps in your current strategy that are costing you growth.
                        </p>
                        <p className="disclaimer">
                            *Nobody passes perfectly. That's why we're here.*
                        </p>

                        <div className="cta-box">
                            <p>Get your full <strong>Gap Analysis Report</strong> by booking a brief discovery call.</p>
                            <button className="btn btn-primary">Book Your Strategy Call</button>
                        </div>
                    </div>
                </div>
                <style>{`
          .results-card {
            text-align: center;
            padding: var(--spacing-lg);
            background: white;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            max-width: 600px;
            margin: 0 auto;
            color: var(--color-primary);
          }
          .score-circle {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            border: 4px solid var(--color-accent);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            margin: var(--spacing-md) auto;
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--color-primary);
          }
          .score-circle small {
            font-size: 1rem;
            color: var(--color-text-light);
          }
          .cta-box {
            margin-top: var(--spacing-md);
            padding: var(--spacing-md);
            background: var(--color-bg-light);
            border-radius: 8px;
          }
          .disclaimer {
            font-style: italic;
            color: var(--color-text-light);
            margin: var(--spacing-sm) 0;
          }
        `}</style>
            </div>
        );
    }

    if (isAnalyzing) {
        return (
            <div className="assessment-container">
                <div className="analyzing-state">
                    <div className="spinner"></div>
                    <h3>Analyzing your profile...</h3>
                    <p>Comparing against wealth benchmarks...</p>
                </div>
                <style>{`
          .analyzing-state {
            text-align: center;
            padding: var(--spacing-xl) 0;
          }
          .spinner {
            width: 50px;
            height: 50px;
            border: 3px solid var(--color-bg-light);
            border-top: 3px solid var(--color-accent);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto var(--spacing-md);
          }
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
            </div>
        );
    }

    const currentQ = questions[step];

    return (
        <div className="assessment-container animate-fade-in">
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                ></div>
            </div>

            <div className="question-card">
                <span className="step-indicator">Step {step + 1} of {questions.length}</span>
                <h2>{currentQ.title}</h2>
                <p>{currentQ.subtitle}</p>

                <div className="options-grid">
                    {currentQ.options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => handleAnswer(currentQ.id, opt)}
                            className="option-btn"
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <style>{`
        .assessment-container {
          max-width: 800px;
          margin: 0 auto;
          padding: var(--spacing-lg) var(--spacing-sm);
        }
        .progress-bar {
          height: 4px;
          background: var(--color-bg-light);
          border-radius: 2px;
          margin-bottom: var(--spacing-lg);
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--color-accent);
          transition: width 0.3s ease;
        }
        .question-card {
          text-align: center;
        }
        .step-indicator {
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-size: 0.875rem;
          color: var(--color-text-light);
          display: block;
          margin-bottom: var(--spacing-sm);
        }
        .question-card h2 {
          font-size: 2.5rem;
          margin-bottom: var(--spacing-xs);
        }
        .question-card p {
          color: var(--color-text-light);
          margin-bottom: var(--spacing-lg);
        }
        .options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-md);
        }
        .option-btn {
          padding: 1.5rem;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1.1rem;
          color: var(--color-primary);
          transition: all 0.2s;
        }
        .option-btn:hover {
          border-color: var(--color-accent);
          background: var(--color-bg-light);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
      `}</style>
        </div >
    );
};

export default AssessmentFunnel;
