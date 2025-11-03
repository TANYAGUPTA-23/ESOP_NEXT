  
  'use client';
import styles from './Management.module.css';

export default function Management() {
  return (
  <section className="management-section">
    <div className="upper-wrapper">
      <header className="questions-header">
        <div className="upper-heading-container">
          <div className="stroke stroke-left" />
          <p className="middle-text">Reach out anytime</p>
          <div className="stroke stroke-right" />
        </div>
        <h1 className="questions-header-title">
          Optimize your Equity Management
        </h1>
        <p className="questions-header-subtitle">
          An all-inclusive platform designed to streamline and enhance the
          entire process of equity management, ensuring a seamless experience
          for users.
        </p>
      </header>
    </div>
    <a href="#" className="call-to-action-button all-btns">
      <span>Get Started Today</span>{" "}
      <img src="./assets/arrow-right.svg" alt="" />
    </a>
    <div className="below-image-container">
      <img
        src="./assets/management2.png"
        alt="Accelorator Dashboard showing funding, investors, and performance metrics"
        className="dashboard-image"
      />
    </div>
    <svg
      className="bg-shape"
      viewBox="0 0 1200 4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="thinGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D8E7F2" stopOpacity={0} />
          <stop offset="50%" stopColor="#D8E7F2" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#D8E7F2" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={1200} height={4} fill="url(#thinGlow)" />
    </svg>
  </section>
  )
};