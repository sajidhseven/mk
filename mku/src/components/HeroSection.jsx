import React from "react";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source
          src="https://mks.org.au/wp-content/uploads/2025/03/MKS-Video-prototype-1-1.mp4"
          type="video/mp4"
        />
      </video>
    </section>
  );
};

export default HeroSection;
