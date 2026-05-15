import './index.css';

const Benefits = () => {
    const benefits = [
        {
            title: 'Expert Mentorship',
            description: 'Learn directly from award-winning editors with 20+ years of industry experience.',
            icon: '👨‍🏫'
        },
        {
            title: 'Exclusive Community',
            description: 'Network with 50 carefully selected creators and collaborate on future projects.',
            icon: '🤝'
        },
        {
            title: 'Portfolio Projects',
            description: 'Create real-world portfolio pieces that attract brands and clients.',
            icon: '🎞️'
        },
        {
            title: 'Lifetime Access',
            description: 'Access all course materials and updates forever. New content added quarterly.',
            icon: '♾️'
        },
        {
            title: 'Job Board Access',
            description: 'Exclusive opportunities with production companies and content studios.',
            icon: '💼'
        },
        {
            title: 'Software Partnerships',
            description: 'Discounted subscriptions to Adobe, DaVinci Resolve Studio, and premium plugins.',
            icon: '🎁'
        },
    ];

    return (
        <section id="benefits" className="benefits-section">
            <div className="benefits-container">
                <div className="benefits-header">
                    <h2 className="benefits-title">Why This Cohort</h2>
                    <p className="benefits-subtitle">
                        We've engineered every aspect of this program for your success
                    </p>
                </div>

                <div className="benefits-grid">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="benefit-card">
                            <div className="benefit-icon-wrapper">
                                <span className="benefit-icon">{benefit.icon}</span>
                            </div>
                            <h3 className="benefit-title">{benefit.title}</h3>
                            <p className="benefit-description">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
