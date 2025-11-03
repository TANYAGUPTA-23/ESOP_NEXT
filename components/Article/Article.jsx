'use client';
import { useState } from "react";
import styles from './Article.module.css';

export default function Article() {
  return (  
  <section className="articles-section">
    <div className="article-wrapper">
      <header className="questions-header">
        <h1 className="questions-header-title">
          Learn. Grow. Lead the Equity Game.
        </h1>
        <p className="questions-header-subtitle">
          Explore our blogs to gain practical knowledge and expert insights that
          help you make smarter equity decisions.
        </p>
      </header>
      <div className="article-grid">
        <div className="article-card">
          <div className="article-card__image-container">
            <img
              src="./assets/article1.jpg"
              alt="Man standing on a pile of gold coins in a city"
              className="article-card__image"
            />
          </div>
          <div className="article-card__content-text">
            <h2 className="article-card__content-text-title">
              Maximizing ESOPs in India: How Smart Vesting Keeps Employees
              and...
            </h2>
            <div className="article-card__author-info">
              <div className="article-card__author-avatar-wrapper">
                <img
                  src="./assets/article_pic.svg"
                  alt="Author's Avatar"
                  className="article-card__author-avatar"
                />
              </div>
              <span className="article-card__author-name">
                Ms. Mohini Varshneya
              </span>
            </div>
          </div>
        </div>
        <div className="article-card">
          <div className="article-card__image-container">
            <img
              src="./assets/article2.jpg"
              alt="Digital network overlay on a landscape"
              className="article-card__image"
            />
          </div>
          <div className="article-card__content-text">
            <h2 className="article-card__content-text-title">
              How ESOPs Improve Employee Retention and Engagement in U.S. W...
            </h2>
            <div className="article-card__author-info">
              <div className="article-card__author-avatar-wrapper">
                <img
                  src="./assets/article_pic.svg"
                  alt="Author's Avatar"
                  className="article-card__author-avatar"
                />
              </div>
              <span className="article-card__author-name">
                Ms. Mohini Varshneya
              </span>
            </div>
          </div>
        </div>
        <div className="article-card">
          <div className="article-card__image-container">
            <img
              src="./assets/article3.jpg"
              alt="Seedling growing out of a stack of coins"
              className="article-card__image"
            />
          </div>
          <div className="article-card__content-text">
            <h2 className="article-card__content-text-title">
              Understanding Amendments vs Variations in terms of ESOP Schemes...
            </h2>
            <div className="article-card__author-info">
              <div className="article-card__author-avatar-wrapper">
                <img
                  src="./assets/article_pic.svg"
                  alt="Author's Avatar"
                  className="article-card__author-avatar"
                />
              </div>
              <span className="article-card__author-name">
                Ms. Mohini Varshneya
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="article-footer">
        <button className="article-footer__button">View All Articles</button>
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