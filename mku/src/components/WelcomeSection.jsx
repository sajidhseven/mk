import React from "react";

const WelcomeSection = () => {
    return (
        <section className="welcome-section">
            <img src="/Hero.jpg" alt="Welcome Background" className="welcome-bg-image" />
            <div className="welcome-overlay"></div>
            <div className="welcome-content">
                <h1>WELCOME TO MELBOURNE KANNADA SANGA</h1>
            </div>
        </section>
    );
};

export default WelcomeSection;
