import Navbar from "../Navbar/index";
import BrandTrust from "../BrandTrust/index";
import Curriculum from "../Curriculum/index";
import FounderStory from "../FounderStory/index";
import FinalCTA from "../FinalCTA/index";
import Footer from "../Footer/index";
import './index.css';

const Home = () => {
    return (
        <div className="landing-page">
            <Navbar />
            
            <header className="hero-container">
                <div className="hero-background">
                    <img src="/hero-bg.png" alt="Video Editor at work" className="bg-image" />
                    <div className="hero-overlay"></div>
                </div>

                <div className="hero-content">
                    <span className="hero-label">VIDEO EDITING COHORT</span>
                    
                    <h1 className="hero-title">
                        Go from zero to <br />
                        <span className="italic-red">editing</span> like a pro <br />
                        — in 4 weeks
                    </h1>

                    <p className="hero-description">
                        A practical, creator-first cohort designed to turn beginners into high-value video editors using modern workflows, storytelling systems, and AI-powered tools.
                    </p>

                    <div className="hero-buttons">
                        <button className="apply-btn">Apply For Cohort →</button>
                        <button className="trailer-btn">
                            <span className="play-icon">▶</span> Watch Trailer
                        </button>
                    </div>

                    <div className="hero-features">
                        <div className="feature-item">
                            <span className="feature-icon">((●))</span>
                            <span>Live Sessions</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">💼</span>
                            <span>Real Projects</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">👥</span>
                            <span>Community Access</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">⭐</span>
                            <span>Expert Mentorship</span>
                        </div>
                    </div>
                </div>
            </header>

            <Curriculum />
            <FounderStory />
            <BrandTrust />
            <FinalCTA />
            <Footer />
        </div>
    );
};

export default Home;