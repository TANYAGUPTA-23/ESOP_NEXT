'use client';
import { useState } from "react";
import styles from './Team.module.css';

export default function Team() {
  return (
<section className="team-section">
    <div className="team-section__wrapper">
      <header className="questions-header">
        <div className="questions-header-tag-container header-tag-container">
          <span className="questions-header-tag-text">Our Amazing Team</span>
        </div>
        <h1 className="questions-header-title">Get to Know</h1>
        <p className="questions-header-subtitle">
          Our diverse team of experts combines deep domain knowledge in law,
          finance, and technology to deliver the best ESOP management platform
          in India
        </p>
      </header>
      <div className="team-section__cards-container">
        <div className="team-member-card">
          <div className="card__text-content">
            <div className="content__profile-upper">
              <span className="profile-upper__name">Pavan Kumar Vijay</span>
              <span className="profile-upper__designation">
                Corporate Professionals Founder
              </span>
            </div>
            <div className="content__social-links">
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="X Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 2.5H6L13 13.5H10L3 2.5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.11733 8.9707L3 13.5"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13 2.5L8.88266 7.02933"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="LinkedIn Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 14C3.34333 14 2 12.6567 2 11V5C2 3.34333 3.34333 2 5 2H11C12.6567 2 14 3.34333 14 5V11C14 12.6567 12.6567 14 11 14H5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 8C5.5 6.61933 6.61933 5.5 8 5.5C9.38067 5.5 10.5 6.61933 10.5 8C10.5 9.38067 9.38067 10.5 8 10.5C6.61933 10.5 5.5 9.38067 5.5 8Z"
                    stroke="#D5DBE6"
                    strokeMiterlimit={10}
                  />
                  <path
                    d="M10.5 4.75C10.5 4.336 10.836 4 11.25 4C11.664 4 12 4.336 12 4.75C12 5.164 11.664 5.5 11.25 5.5C10.836 5.5 10.5 5.164 10.5 4.75Z"
                    fill="#D5DBE6"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="Instagram Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 14C2.224 14 2 13.776 2 13.5V2.5C2 2.224 2.224 2 2.5 2H13.5C13.776 2 14 2.224 14 2.5V13.5C14 13.776 13.776 14 13.5 14H2.5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 7V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 7V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 8.75C7.5 7.78333 8.28333 7 9.25 7C10.2167 7 11 7.78333 11 8.75V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.75 5.25C4.75 4.836 5.086 4.5 5.5 4.5C5.914 4.5 6.25 4.836 6.25 5.25C6.25 5.664 5.914 6 5.5 6C5.086 6 4.75 5.664 4.75 5.25Z"
                    fill="#D5DBE6"
                  />
                </svg>
              </a>
            </div>
          </div>
          <div className="card__image-container">
            <div className="card__image-placeholder">
              <img src="./assets/team1.jpg" alt="" />
            </div>
          </div>
        </div>
        <div className="team-member-card">
          <div className="card__text-content">
            <div className="content__profile-upper">
              <span className="profile-upper__name">Ms. Mohini Varshneya</span>
              <span className="profile-upper__designation">
                Head of ESOP &amp; Insider Laws
              </span>
            </div>
            <div className="content__social-links">
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="X Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 2.5H6L13 13.5H10L3 2.5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.11733 8.9707L3 13.5"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13 2.5L8.88266 7.02933"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="LinkedIn Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 14C3.34333 14 2 12.6567 2 11V5C2 3.34333 3.34333 2 5 2H11C12.6567 2 14 3.34333 14 5V11C14 12.6567 12.6567 14 11 14H5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 8C5.5 6.61933 6.61933 5.5 8 5.5C9.38067 5.5 10.5 6.61933 10.5 8C10.5 9.38067 9.38067 10.5 8 10.5C6.61933 10.5 5.5 9.38067 5.5 8Z"
                    stroke="#D5DBE6"
                    strokeMiterlimit={10}
                  />
                  <path
                    d="M10.5 4.75C10.5 4.336 10.836 4 11.25 4C11.664 4 12 4.336 12 4.75C12 5.164 11.664 5.5 11.25 5.5C10.836 5.5 10.5 5.164 10.5 4.75Z"
                    fill="#D5DBE6"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="Instagram Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 14C2.224 14 2 13.776 2 13.5V2.5C2 2.224 2.224 2 2.5 2H13.5C13.776 2 14 2.224 14 2.5V13.5C14 13.776 13.776 14 13.5 14H2.5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 7V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 7V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 8.75C7.5 7.78333 8.28333 7 9.25 7C10.2167 7 11 7.78333 11 8.75V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.75 5.25C4.75 4.836 5.086 4.5 5.5 4.5C5.914 4.5 6.25 4.836 6.25 5.25C6.25 5.664 5.914 6 5.5 6C5.086 6 4.75 5.664 4.75 5.25Z"
                    fill="#D5DBE6"
                  />
                </svg>
              </a>
            </div>
          </div>
          <div className="card__image-container">
            <div className="card__image-placeholder">
              <img src="./assets/team2.jpg" alt="" />
            </div>
          </div>
        </div>
        <div className="team-member-card">
          <div className="card__text-content">
            <div className="content__profile-upper">
              <span className="profile-upper__name">Sanchit Vijay</span>
              <span className="profile-upper__designation">
                Partner &amp; Head - Valuation
              </span>
            </div>
            <div className="content__social-links">
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="X Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 2.5H6L13 13.5H10L3 2.5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.11733 8.9707L3 13.5"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13 2.5L8.88266 7.02933"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="LinkedIn Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 14C3.34333 14 2 12.6567 2 11V5C2 3.34333 3.34333 2 5 2H11C12.6567 2 14 3.34333 14 5V11C14 12.6567 12.6567 14 11 14H5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 8C5.5 6.61933 6.61933 5.5 8 5.5C9.38067 5.5 10.5 6.61933 10.5 8C10.5 9.38067 9.38067 10.5 8 10.5C6.61933 10.5 5.5 9.38067 5.5 8Z"
                    stroke="#D5DBE6"
                    strokeMiterlimit={10}
                  />
                  <path
                    d="M10.5 4.75C10.5 4.336 10.836 4 11.25 4C11.664 4 12 4.336 12 4.75C12 5.164 11.664 5.5 11.25 5.5C10.836 5.5 10.5 5.164 10.5 4.75Z"
                    fill="#D5DBE6"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="social-link__icon-wrapper"
                aria-label="Instagram Profile"
              >
                <svg
                  className="social-link__icon-svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 14C2.224 14 2 13.776 2 13.5V2.5C2 2.224 2.224 2 2.5 2H13.5C13.776 2 14 2.224 14 2.5V13.5C14 13.776 13.776 14 13.5 14H2.5Z"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 7V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 7V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 8.75C7.5 7.78333 8.28333 7 9.25 7C10.2167 7 11 7.78333 11 8.75V11"
                    stroke="#D5DBE6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.75 5.25C4.75 4.836 5.086 4.5 5.5 4.5C5.914 4.5 6.25 4.836 6.25 5.25C6.25 5.664 5.914 6 5.5 6C5.086 6 4.75 5.664 4.75 5.25Z"
                    fill="#D5DBE6"
                  />
                </svg>
              </a>
            </div>
          </div>
          <div className="card__image-container">
            <div className="card__image-placeholder">
              <img src="./assets/team3.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="team-section__bottom">
        <button className="bottom__explore-button">Explore Our Team!</button>
      </div>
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
