'use client';
import styles from './Integration.module.css';

export default function Integration() {
  return (
    <div className="integration-section">
    <div className="integration-wrapper">
      <header className="integration-header">
        <div className="header-tag-container">
          <span className="header-tag-text">Integrations</span>
        </div>
        <h1 className="header-title">
          Seamlessly Integrate with the Tools You Already Use
        </h1>
        <p className="header-subtitle">
          Save time, reduce manual work, and make your ESOP workflows smarter.
        </p>
      </header>
      <div className="integration-img">
        <video
  className="integration-image"
  autoPlay
  muted
  loop
  playsInline
>

          <source src="/assets/integration.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Button overlay */}
        <a href="#" className="cta-btn2 btn-primary2 all-btns">
          <span className="text-wrapper">
            <span className="text-default">Start your journey</span>
            <span className="text-hover">Get started today</span>
          </span>
          <img src="/assets/arrow-right.svg" alt="" />
        </a>
      </div>
    </div>
    <svg
      className="bg-shape"
      viewBox="0 0 1200 4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="edgeFadeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D8E7F2" stopOpacity={0} />
          <stop offset="10%" stopColor="#D8E7F2" stopOpacity="0.6" />
          <stop offset="90%" stopColor="#D8E7F2" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#D8E7F2" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={1200} height={4} fill="url(#edgeFadeGlow)" />
    </svg>
  </div>
  );
}
