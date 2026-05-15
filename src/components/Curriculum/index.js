import './index.css';

const Curriculum = () => {
    const modules = [
        {
            id: "01",
            title: "Advanced Storytelling",
            subtitle: "Techniques",
            description: "Learn the art of storytelling that keeps viewers hooked. Master pacing, emotion, rhythm and cinematic editing.",
            points: ["Story structure for video", "Pacing & rhythm mastery", "Emotion-driven editing", "Retention-focused cuts", "Cinematic transitions & flow"],
            image: "/curr-1.png"
        },
        {
            id: "02",
            title: "Becoming a Social Media",
            subtitle: "Content Creator",
            description: "Learn how to create engaging content that grows audiences and builds your personal brand across platforms.",
            points: ["Reels, Shorts & TikTok editing", "Hook creation techniques", "Trending content strategies", "Personal branding basics", "Content planning & repurposing"],
            image: "/curr-2.png"
        },
        {
            id: "03",
            title: "How to Establish an",
            subtitle: "Agency",
            description: "Go beyond editing. Build your own agency, attract clients and scale a profitable creative business.",
            points: ["Niche selection & positioning", "Client acquisition strategies", "Pricing & proposal system", "Team building basics", "Scaling & automation"],
            image: "/curr-3.png"
        },
        {
            id: "04",
            title: "AI Creative Studio",
            subtitle: "Techniques",
            description: "Leverage AI tools to 10x your creativity and productivity. Work faster, smarter and deliver exceptional results.",
            points: ["AI video editing workflows", "AI tools for creators", "Automating repetitive tasks", "AI for effects & animations", "Building your AI creative studio"],
            image: "/curr-4.png"
        }
    ];

    const features = [
        { title: "Industry-Relevant Curriculum", icon: "🎬", desc: "Learn what the industry actually uses. No outdated theory, only in-demand skills." },
        { title: "Project-Based Learning", icon: "💼", desc: "Work on real projects, build your portfolio and stand out in the competitive market." },
        { title: "Community & Mentorship", icon: "👥", desc: "Join a community of ambitious creators and get guidance from industry professionals." },
        { title: "Career & Business Growth", icon: "🚀", desc: "From getting hired to building your own agency — we guide you at every step." },
        { title: "Modern Tools & Workflows", icon: "⚡", desc: "Master the latest tools, AI workflows and editing systems used by top creators." },
        { title: "Future-Ready Mindset", icon: "👑", desc: "Develop the mindset, discipline and systems that make you unstoppable." }
    ];

    return (
        <section className="curriculum-section">
            <div className="curr-container">
                <span className="curr-label">WHAT YOU ARE GOING TO LEARN</span>
                <h2 className="curr-title">
                    A 3-Month <span className="italic-red">Experience.</span><br />
                    A Lifetime <span className="italic-red">Advantage.</span>
                </h2>
                <p className="curr-description">
                    This is not just another editing course. It's a complete creator journey designed to turn you into a high-value editor, creator and entrepreneur.
                </p>

                <div className="curr-grid">
                    {modules.map((m, i) => (
                        <div key={i} className="curr-card">
                            <div className="card-image">
                                <span className="card-id">{m.id}</span>
                                <img src={m.image} alt={m.title} />
                            </div>
                            <div className="card-content">
                                <h3 className="card-title">{m.title} <br /><span className="text-red">{m.subtitle}</span></h3>
                                <p className="card-desc">{m.description}</p>
                                <ul className="card-points">
                                    {m.points.map((p, j) => (
                                        <li key={j}><span>›</span> {p}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="transformation-header">
                    <span className="curr-label">WHY THIS COHORT</span>
                    <h2 className="curr-title">Not Just Skills. <br />A Complete <span className="italic-red">Transformation.</span></h2>
                    <p className="curr-description">We focus on real-world skills, modern workflows and mindset building to help you become future-ready.</p>
                </div>

                <div className="features-grid">
                    {features.map((f, i) => (
                        <div key={i} className="feature-card-v2">
                            <div className="feature-icon-v2">{f.icon}</div>
                            <div className="feature-info-v2">
                                <h4>{f.title}</h4>
                                <p>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Curriculum;
