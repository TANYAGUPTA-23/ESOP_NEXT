'use client';

export default function Hero() {
  return (
    <>
      <section className="hero-section">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video"
        >
          <source src="/assets/hero_video.mp4" type="video/mp4" />
        </video>

        <div className="container">
          {/* Top Ad Banner */}
          <div className="top-ad-banner all-banners">
            <img src="/assets/hero.svg" alt="Hero Icon" />
            India's #1 ESOP Service Platform | Trusted by 200+ Companies
          </div>

          {/* Headline */}
          <h1 className="headline">
            Empowering Founders to Manage Equity, ESOPs, and{" "}
            <span className="animated-words">
              <ul className="t">
                <li><span className="gradient-text">Success</span></li>
                <li><span className="gradient-text">Growth</span></li>
                <li><span className="gradient-text">Control</span></li>
              </ul>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="subtitle">
            A powerful platform to plan, track, and manage your cap table and ESOPs — all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="cta-buttons">
            <a
              href="#"
              className="cta-button cta-primary all-btns"
            >
              <span>Get Started Today</span>
              <img src="/assets/arrow-right.svg" alt="Arrow" />
            </a>
            <a
              href="#"
              className="cta-button cta-secondary"
            >
              Watch Demo
            </a>
          </div>
        </div>
      </section>

      {/* 👇 Below Hero Decorative Section */}
      <div className="below_hero">
        <img src="/assets/below_hero.png" alt="Below Hero Graphic" />

        <svg
          className="bg-shape"
          viewBox="0 0 1200 4"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="thinGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D8E7F2" stopOpacity="0" />
              <stop offset="50%" stopColor="#D8E7F2" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#D8E7F2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1200" height="4" fill="url(#thinGlow)" />
        </svg>
      </div>
    </>
  );
}
