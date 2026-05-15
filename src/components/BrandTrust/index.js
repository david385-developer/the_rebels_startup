import './index.css';

const BrandTrust = () => {
    const avatars = [
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&q=80",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&q=80",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&q=80",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&q=80",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&q=80"
    ];

    return (
        <section className="brand-trust">
            <div className="trust-container">
                <div className="avatars-orbit">
                    {avatars.map((url, i) => (
                        <div key={i} className={`avatar-wrapper avatar-${i + 1}`}>
                            <img src={url} alt="Creator" />
                        </div>
                    ))}
                </div>

                <div className="trust-content">
                    <h2 className="trust-title">Look who's hiring from us</h2>
                    <div className="logos-grid">
                        <div className="logo-box">
                            <img src="https://cdn.worldvectorlogo.com/logos/unacademy-1.svg" alt="Unacademy" />
                            <span>unacademy</span>
                        </div>
                        <div className="logo-box">
                            <img src="https://cdn.worldvectorlogo.com/logos/google-2015.svg" alt="Google" />
                            <span>Google</span>
                        </div>
                        <div className="logo-box">
                            <img src="https://cdn.worldvectorlogo.com/logos/y-combinator.svg" alt="YAAS" />
                            <span>YAAS</span>
                        </div>
                        <div className="logo-box">
                            <img src="https://cdn.worldvectorlogo.com/logos/amazon-icon.svg" alt="Swish" />
                            <span>Swish</span>
                        </div>
                        <div className="logo-box">
                            <img src="https://cdn.worldvectorlogo.com/logos/vedantu.svg" alt="Vedantu" />
                            <span>Vedantu</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandTrust;
