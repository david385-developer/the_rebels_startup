import './index.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-container">
                {/* Left Side - Content */}
                <div className="hero-left">
                    <div className="hero-content">
                        <h1 className="hero-title animate-fadeUp">
                            Master the Art of <span className="text-gradient-red">Cinematic Editing</span>
                        </h1>
                        
                        <p className="hero-subtitle animate-fadeUp" style={{ animationDelay: '0.2s' }}>
                            Join our elite cohort of creators learning from industry legends. 
                            Transform your vision into viral, cinema-quality content.
                        </p>

                        <div className="hero-ctas animate-fadeUp" style={{ animationDelay: '0.4s' }}>
                            <button className="btn-hero btn-hero-primary">
                                Secure Your Spot
                                <span className="cta-arrow">→</span>
                            </button>
                            <button className="btn-hero btn-hero-secondary">
                                View Curriculum
                            </button>
                        </div>

                        <div className="hero-trust animate-fadeUp" style={{ animationDelay: '0.6s' }}>
                            <div className="trust-item">
                                <span className="trust-icon">✓</span>
                                <span>Limited to 50 creators</span>
                            </div>
                            <div className="trust-item">
                                <span className="trust-icon">✓</span>
                                <span>Next cohort starts March 2026</span>
                            </div>
                            <div className="trust-item">
                                <span className="trust-icon">✓</span>
                                <span>100% money-back guarantee</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Image */}
                <div className="hero-right">
                    <div className="hero-image-wrapper">
                        <div className="hero-glow"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&q=80" 
                            alt="Cinematic editing setup" 
                            className="hero-image"
                        />
                        <div className="hero-overlay"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
