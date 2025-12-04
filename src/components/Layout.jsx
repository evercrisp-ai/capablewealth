import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    return (
        <div className="layout">
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container navbar-content">
                    <Link to="/" className="logo">
                        CAPABLE <span className="text-accent">WEALTH</span>
                    </Link>
                    <div className="nav-links">
                        <Link to="/about">About</Link>
                        <Link to="/who-we-serve">Who We Serve</Link>
                        <Link to="/work-with-us" className="btn-nav">Work With Us</Link>
                    </div>
                </div>
            </nav>

            <main>{children}</main>

            <footer className="footer">
                <div className="container footer-grid">
                    <div className="footer-col">
                        <h3>CAPABLE WEALTH</h3>
                        <p>Honest guidance for your financial future.</p>
                    </div>
                    <div className="footer-col">
                        <h4>Explore</h4>
                        <Link to="/about">About Us</Link>
                        <Link to="/who-we-serve">Who We Serve</Link>
                        <Link to="/work-with-us">Contact</Link>
                    </div>
                    <div className="footer-col">
                        <h4>Contact</h4>
                        <p>hello@capablewealth.com</p>
                        <p>(555) 123-4567</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Capable Wealth. All rights reserved.</p>
                </div>
            </footer>

            <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 2rem 0;
          transition: all 0.4s ease;
        }
        .navbar.scrolled {
          background: rgba(5, 9, 17, 0.9);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: white;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-links a {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-text-muted);
        }
        .nav-links a:hover {
          color: var(--color-accent);
        }
        .btn-nav {
          border: 1px solid var(--color-accent);
          padding: 0.5rem 1.5rem;
          border-radius: 2px;
          color: var(--color-accent) !important;
        }
        .btn-nav:hover {
          background: var(--color-accent);
          color: var(--color-primary) !important;
        }

        .footer {
          background: var(--color-primary);
          padding: var(--spacing-lg) 0 var(--spacing-md);
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }
        .footer-col h3 {
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }
        .footer-col h4 {
          color: var(--color-accent);
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .footer-col a {
          display: block;
          margin-bottom: 0.8rem;
          color: var(--color-text-muted);
        }
        .footer-col a:hover {
          color: white;
        }
        .footer-col p {
          color: var(--color-text-muted);
          margin-bottom: 0.5rem;
        }
        .footer-bottom {
          text-align: center;
          padding-top: var(--spacing-md);
          border-top: 1px solid rgba(255,255,255,0.05);
          color: var(--color-text-muted);
          font-size: 0.8rem;
        }
      `}</style>
        </div>
    );
};

export default Layout;
