'use client';
import { useState } from "react";
import styles from './BelowHero.module.css';

export default function TrustedCompanies() {
  return (
    <section className={styles.belowHeroSection}>
      <div className={styles.belowContainer}>
        <h1>
          <span className={`${styles.wrapControl} ${styles.gradientText1}`}>
            Trusted by India's Fastest Growing
          </span>
          <br />
          <span className={styles.gradientText1}>Companies</span>
        </h1>

        <p className={styles.subtitle}>
          Join 200+ innovative companies managing their ESOPs with us
        </p>

        {/* Infinite Logo Carousel */}
        <div className={styles.logoGalleryWrapper}>
          <div className={styles.logoTrack}>
            {/* First group of logos */}
            <div className={styles.logoGroup}>
              <div className={styles.logoItem}><img src="/assets/l1.svg" alt="Logo 1" /></div>
              <div className={styles.logoItem}><img src="/assets/l2.svg" alt="Logo 2" /></div>
              <div className={styles.logoItem}><img src="/assets/l3.svg" alt="Logo 3" /></div>
              <div className={styles.logoItem}><img src="/assets/l4.svg" alt="Logo 4" /></div>
              <div className={styles.logoItem}><img src="/assets/l5.svg" alt="Logo 5" /></div>
            </div>

            {/* Duplicate for seamless scroll */}
            <div className={styles.logoGroup}>
              <div className={styles.logoItem}><img src="/assets/l1.svg" alt="Logo 1" /></div>
              <div className={styles.logoItem}><img src="/assets/l2.svg" alt="Logo 2" /></div>
              <div className={styles.logoItem}><img src="/assets/l3.svg" alt="Logo 3" /></div>
              <div className={styles.logoItem}><img src="/assets/l4.svg" alt="Logo 4" /></div>
              <div className={styles.logoItem}><img src="/assets/l5.svg" alt="Logo 5" /></div>
            </div>
          </div>
        </div>
      </div>

      {/* ✨ Thin glowing line SVG */}
      <svg
        className={styles.bgShape}
        viewBox="0 0 1200 4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="edgeFadeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D8E7F2" stopOpacity="0" />
            <stop offset="10%" stopColor="#D8E7F2" stopOpacity="0.6" />
            <stop offset="90%" stopColor="#D8E7F2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#D8E7F2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1200" height="4" fill="url(#edgeFadeGlow)" />
      </svg>
    </section>
  );
}
