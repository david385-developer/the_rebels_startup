import './index.css';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Alex Rivera",
            role: "Cinematic Creator",
            text: "This cohort completely changed my perspective on editing. I went from making basic vlogs to creating cinematic stories that actually convert. The red room sessions are legendary.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80",
            platform: "YouTube"
        },
        {
            name: "Sarah Chen",
            role: "Content Strategist",
            text: "The storytelling mastery module alone is worth the price. I've seen a 300% increase in my retention rates since implementing these techniques.",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80",
            platform: "Instagram"
        },
        {
            name: "Marcus Thorne",
            role: "Professional Editor",
            text: "I've been editing for 5 years, but the advanced grading workflows taught here are next level. It's the difference between 'good' and 'premium'.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80",
            platform: "Freelance"
        }
    ];

    return (
        <section id="testimonials" className="testimonials-section">
            <div className="testimonials-container">
                <div className="testimonials-header">
                    <h2 className="testimonials-title">Creator <span className="text-gradient-red">Feedback</span></h2>
                    <p className="testimonials-subtitle">Join 500+ creators who have leveled up their cinematic game</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="testimonial-card animate-fadeUp" style={{ animationDelay: `${idx * 0.2}s` }}>
                            <div className="testimonial-content">
                                <p className="testimonial-text">"{t.text}"</p>
                            </div>
                            <div className="testimonial-footer">
                                <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">{t.name}</h4>
                                    <p className="testimonial-role">{t.role} • {t.platform}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
