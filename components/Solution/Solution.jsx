'use client';
import { useState } from "react";
import styles from './Solution.module.css';

export default function Solution() {
  // manage active tab in React state
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    "Founders",
    "HR Teams",
    "Legal & Compliance",
    "Investors",
    "Advisors",
  ];

  const contents = [
    {
      title: "Launch ESOPs Fast",
      points: [
        "Generate compliant ESOP scheme solutions in minutes",
        "Model dilution scenarios before committing",
        "Attract top talent with competitive equity packages",
      ],
    },
    {
      title: "Automate Grant & Vesting",
      points: [
        "Automated vesting schedules and grant management",
        "Employee self-service portal for transparency",
        "Reduce manual tracking and spreadsheet errors",
      ],
    },
    {
      title: "Ensure Legal Compliance",
      points: [
        "Generate legally compliant agreements",
        "Maintain audit-ready records",
        "Track compliance deadlines efficiently",
      ],
    },
    {
      title: "Stay Audit-Ready",
      points: [
        "Monitor investment performance",
        "Access detailed ESOP reports",
        "Evaluate equity distribution trends",
      ],
    },
    {
      title: "Partner-Ready Tools",
      points: [
        "Get expert guidance on ESOP design",
        "Review legal & financial implications",
        "Optimize ESOP strategies for clients",
      ],
    },
  ];

  return (
    <div className="solution-section">
      <div className="solution-wrapper">
        {/* Header */}
        <header className="solution-header">
          <div className="header-tag-container">
            <span className="header-tag-text">Solutions</span>
          </div>
          <h1 className="header-title">Tailored Solutions for Every Stakeholder</h1>
          <p className="header-subtitle">
            Powerful tools designed for your specific role and needs
          </p>
        </header>
        <div className="solution-content-wrapper">
        {/* Tabs */}
        <div className="stakeholder-tabs-container">
          <ul className="stakeholder-tabs-list">
            {tabs.map((tab, i) => (
              <li
                key={i}
                className={`stakeholder-tab ${activeTab === i ? "active" : ""}`}
              >
                <button
                  className="tab-button"
                  onClick={() => setActiveTab(i)}
                >
                  {tab}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Content */}
        <div className="stakeholder-details-container">
          <div className="details-left-media">
            <img
              src="./assets/solution.png"
              alt="Activity Dashboard and Code Snippet"
              className="details-media-image"
            />
          </div>

          <div className="details-right-content">
            {contents.map((content, i) => (
              <div
                key={i}
                className={`content-text-wrapper ${
                  activeTab === i ? "active" : ""
                }`}
              >
                <h2 className="content-title">{content.title}</h2>
                <ul className="content-points-list">
                  {content.points.map((point, idx) => (
                    <li key={idx} className="content-point-item">
                      <svg
                        className="point-icon"
                        width={22}
                        height={22}
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_346_224)">
                          <path
                            d="M4 11.4467L8.79421 16.2501L18 7.05337L16.6784 5.75L8.79421 13.625L5.30334 10.1341L4 11.4467Z"
                            fill="white"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_346_224">
                            <rect
                              width={14}
                              height={14}
                              fill="white"
                              transform="translate(4 4)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      <span className="point-text">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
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
