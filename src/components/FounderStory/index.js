import './index.css';

const FounderStory = () => {
    const storyPoints = [
        {
            icon: "👥",
            title: "Trained Many Editors. Learned Even More.",
            text: "During that time, I trained many video editing interns. Teaching them, working with them, and seeing their journey taught me as much as the experience itself."
        },
        {
            icon: "💼",
            title: "Co-founded Provlogic.",
            text: "I co-founded a company called Provlogic, where we worked with creators and brands to build powerful digital experiences."
        },
        {
            icon: "❗",
            title: "The Hiring Struggle Was Real.",
            text: "At Provlogic, I faced the same problem again and again — finding pure talent. Most editors didn't even have the basics right. It was frustrating."
        },
        {
            icon: "❓",
            title: "What Are They Learning?",
            text: "I started wondering — what exactly are these people learning in academies? Why is there such a big gap between what the industry needs and what's being taught?"
        },
        {
            icon: "⭐",
            title: "And That's How This Was Born.",
            text: "That's why I started The Rebel Cohort — to build a new generation of Editing Rebels who are skilled, fearless, story-driven, and industry-ready."
        }
    ];

    const testimonials = [
        { text: "The way you teach is different. You don't just show the tools, you teach the thinking behind every edit. It changed my whole approach.", author: "Editor", role: "Freelance Video Editor" },
        { text: "Before this, editing felt confusing. Now I have clarity, systems and confidence. I improved in weeks what I couldn't in months.", author: "Editor", role: "Social Media Agency" },
        { text: "You push us to think like creators, not just editors. That's what makes your training so practical and life-changing.", author: "Editor", role: "YouTube Automation" },
        { text: "Your feedbacks are next level. You point out things we never notice. That's why every session feels like a growth boost.", author: "Editor", role: "Content Creator" },
        { text: "I got my first paid client after applying what I learned here. This training literally changed my life.", author: "Editor", role: "Freelance Editor" }
    ];

    return (
        <section className="founder-story">
            <div className="story-container">
                <div className="story-main">
                    <div className="story-content">
                        <span className="curr-label">MY STORY</span>
                        <h2 className="curr-title">Why I Started <br />The <span className="italic-red">Rebel Cohort.</span></h2>
                        <p className="founder-intro">Hi, I'm <span className="name-red">Vishw Arya.</span></p>
                        <p className="founder-desc">
                            I worked as a content professional in top marketing agencies in Hyderabad and Pune, 
                            where I was part of high-performing teams, working on massive campaigns for big brands.
                        </p>

                        <div className="story-points">
                            {storyPoints.map((p, i) => (
                                <div key={i} className="story-item">
                                    <div className="story-icon">{p.icon}</div>
                                    <div className="story-text">
                                        <h4>{p.title}</h4>
                                        <p>{p.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="manifesto-box">
                            <span className="lightning">⚡</span>
                            <p>This isn't just a course. <br /><span className="italic-red">It's a movement to raise the standards.</span></p>
                        </div>
                    </div>

                    <div className="story-visual">
                        <div className="founder-img-wrapper">
                            <img src="/founder.png" alt="Vishw Arya" />
                            <div className="visual-overlay"></div>
                            <div className="visual-logo">PROVLOGIC</div>
                        </div>
                    </div>
                </div>

                <div className="trainee-section">
                    <span className="curr-label">WHAT MY TRAINEES SAY</span>
                    <div className="trainee-header">
                        <h2 className="curr-title">Real Editors. Real Stories. <br /><span className="italic-red">Real Impact.</span></h2>
                        <p className="trainee-intro">Every editor who trained under me has a story. Here's what they say about their journey.</p>
                    </div>

                    <div className="testimonial-row">
                        {testimonials.map((t, i) => (
                            <div key={i} className="test-card-v2">
                                <span className="quote-mark">“</span>
                                <p>{t.text}</p>
                                <div className="test-author">
                                    <span className="author-name">{t.author}</span>
                                    <span className="author-role">{t.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cta-banner">
                        <div className="banner-text">
                            <span className="star-icon">★</span>
                            <p>I don't just train editors. I build <span className="italic-red">Editing Rebels.</span></p>
                        </div>
                        <button className="join-rebellion">Join The Rebellion →</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FounderStory;
