import { useState } from 'react';
import './index.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-logo">
                    <div className="logo-icon">
                        <div className="bar bar-1"></div>
                        <div className="bar bar-2"></div>
                        <div className="bar bar-3"></div>
                    </div>
                    <div className="logo-text">
                        <span>THE REBEL</span>
                        <span>COHORT</span>
                    </div>
                </div>

                <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                    <a href="/" className="nav-link active">Home</a>
                    <a href="/" className="nav-link">About</a>
                    <a href="/" className="nav-link">Hire From Us</a>
                    <a href="/" className="nav-link">Courses</a>
                    <a href="/" className="nav-link">Community</a>
                    <a href="/" className="nav-link">Projects</a>
                </div>

                <div className="navbar-actions">
                    <button className="enroll-button">Enroll Now</button>
                    <button 
                        className="mobile-toggle" 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
