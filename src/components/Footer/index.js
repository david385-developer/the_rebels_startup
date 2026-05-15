import './index.css';

const Footer = () => {
    return (
        <footer className="rebel-footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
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
                        <p className="brand-desc">
                            Building the next generation of Editing Rebels who are skilled, fearless, story-driven, and industry-ready.
                        </p>
                        <div className="social-icons">
                            <a href="/"><span>▶</span></a>
                            <a href="/"><span>📸</span></a>
                            <a href="/"><span>in</span></a>
                            <a href="/"><span>👾</span></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Explore</h4>
                        <a href="/">Home</a>
                        <a href="/">About</a>
                        <a href="/">Hire From Us</a>
                        <a href="/">Courses</a>
                        <a href="/">Community</a>
                        <a href="/">Projects</a>
                    </div>

                    <div className="footer-column">
                        <h4>Resources</h4>
                        <a href="/">Blog</a>
                        <a href="/">Free Resources</a>
                        <a href="/">Editing Tools</a>
                        <a href="/">Career Guide</a>
                        <a href="/">FAQs</a>
                    </div>

                    <div className="footer-column">
                        <h4>Company</h4>
                        <a href="/">About Us</a>
                        <a href="/">Our Mission</a>
                        <a href="/">Privacy Policy</a>
                        <a href="/">Terms of Use</a>
                        <a href="/">Contact Us</a>
                    </div>

                    <div className="footer-column">
                        <h4>Get in Touch</h4>
                        <div className="contact-item">
                            <span className="contact-icon">✉</span>
                            <a href="mailto:hello@therebelcohort.com">hello@therebelcohort.com</a>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <a href="tel:+917899912345">+91 78999 12345</a>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📍</span>
                            <span>Hyderabad, India</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2025 The Rebel Cohort. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
