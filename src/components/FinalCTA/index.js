import './index.css';

const FinalCTA = () => {
    return (
        <section className="final-cta-section-v2">
            <div className="cta-v2-container">
                <span className="cta-v2-label">CLICK HERE:</span>
                <div className="lightning-icon">⚡</div>
                
                <h2 className="cta-v2-title">
                    Make Yourself <br />
                    a <span className="italic-red">Favour</span> by <br />
                    Becoming the <br />
                    Editor in Just <br />
                    <span className="italic-red">70 Days.</span>
                </h2>

                <p className="cta-v2-desc">
                    This is your sign to stop overthinking and start building real skills. 
                    A complete transformation journey designed to turn you into a confident, in-demand video editor.
                </p>

                <div className="cta-v2-button-wrapper">
                    <button className="join-rebel-btn">
                        Join The Rebel Cohort →
                    </button>
                    <div className="cta-glow"></div>
                </div>

                <div className="cta-v2-footer">
                    <span className="check-icon">✓</span>
                    <span>Limited Seats. High Impact. Real Results.</span>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
