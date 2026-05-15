import './index.css';

const Features = () => {
    const features = [
        {
            title: 'Cinematic Techniques',
            description: 'Master color grading, advanced transitions, and visual effects used in Hollywood productions.',
            icon: '🎬',
            image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&q=80'
        },
        {
            title: 'Storytelling Mastery',
            description: 'Learn how to craft compelling narratives that connect emotionally with your audience.',
            icon: '📖',
            image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=400&q=80'
        },
        {
            title: 'Platform Optimization',
            description: 'Optimize content for TikTok, YouTube, Instagram Reels, and create viral-worthy edits.',
            icon: '📱',
            image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80'
        },
        {
            title: 'Audio Design',
            description: 'Sound design secrets that elevate your edits from good to premium and cinematic.',
            icon: '🎧',
            image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&q=80'
        },
        {
            title: 'Industry Software',
            description: 'Work with Premiere Pro, DaVinci Resolve, Final Cut Pro, and emerging editing software.',
            icon: '⚙️',
            image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=400&q=80'
        },
        {
            title: 'Monetization Strategies',
            description: 'Turn your editing skills into sustainable revenue streams and brand partnerships.',
            icon: '💰',
            image: 'https://images.unsplash.com/photo-1579621970563-fbf46d40bce1?w=400&q=80'
        },
    ];

    return (
        <section id="features" className="features-section">
            <div className="features-container">
                <div className="features-header">
                    <h2 className="features-title">What You Will Learn</h2>
                    <p className="features-subtitle">
                        A comprehensive curriculum designed to make you a master editor
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, idx) => (
                        <div key={idx} className="feature-card">
                            <div className="feature-image-wrapper">
                                <img 
                                    src={feature.image} 
                                    alt={feature.title}
                                    className="feature-image"
                                />
                                <div className="feature-overlay"></div>
                            </div>
                            <div className="feature-content">
                                <span className="feature-icon">{feature.icon}</span>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
