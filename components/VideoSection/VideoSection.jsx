"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./VideoSection.module.css";

export default function VideoSection() {
  const [play, setPlay] = useState(false);
  const iframeRef = useRef(null);
  const overlayRef = useRef(null);
  const videoSource =
    "https://www.youtube.com/embed/cpoXLj24BDY?autoplay=1&mute=0&controls=1";

  useEffect(() => {
    console.log("✅ VideoSection mounted and DOM ready!");

    const videoSection = document.querySelector(`.${styles["video-section"]}`);
    const videoFrame = document.querySelector(`.${styles["video-frame-outer"]}`);
    const overlay = document.querySelector(`.${styles["overlay-image"]}`);

    if (videoSection && videoFrame && overlay) {
      const handleScroll = () => {
        const screenWidth = window.innerWidth;

        if (screenWidth >= 1024) {
          const sectionTop = videoSection.getBoundingClientRect().top;
          const windowHeight = window.innerHeight;

          if (
            sectionTop < windowHeight * 0.4 &&
            sectionTop > -videoSection.offsetHeight * 0.6
          ) {
            videoFrame.style.transform = "scale(1.2)";
            overlay.style.filter = "brightness(100%)";
          } else {
            videoFrame.style.transform = "scale(1)";
            overlay.style.filter = "brightness(50%)";
          }
        } else {
          videoFrame.style.transform = "scale(1)";
          overlay.style.filter = "brightness(50%)";
        }
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  // 🎬 Handle Play Button Click
  const handlePlay = () => {
    if (iframeRef.current && overlayRef.current) {
      iframeRef.current.src = videoSource;
      overlayRef.current.style.opacity = "0";

      setTimeout(() => {
        if (overlayRef.current) overlayRef.current.style.display = "none";
        if (iframeRef.current) iframeRef.current.style.display = "block";
      }, 500);
    }
    setPlay(true);
  };

  return (
    <div className={styles["video-section"]}>
      <div className={styles["wrapper"]}>
        <header className={styles["header"]}>
          <div className={styles["demo-div"]}>
            <span className={styles["demo-text"]}>Demo</span>
          </div>
          <h1 className={styles["title"]}>See ESOP Guardian in Action</h1>
          <p className={styles["subtitle"]}>
            Explore how our platform simplifies ESOP management, guiding you
            from setup to execution with ease and efficiency.
          </p>
        </header>

        <div className={styles["video-frame-outer"]}>
          <div className={styles["video-wrapper"]}>
            {!play ? (
              <div
                ref={overlayRef}
                className={styles["video-overlay"]}
                onClick={handlePlay}
              >
                <Image
                  src="/assets/video.png"
                  alt="Video Thumbnail"
                  width={1280}
                  height={720}
                  className={styles["overlay-image"]}
                />
                <button
                  id="playButton"
                  aria-label="Play video"
                  className={styles["play-button"]}
                >
                  <Image
                    src="/assets/play.png"
                    alt="Play"
                    width={64}
                    height={64}
                  />
                </button>
              </div>
            ) : (
              <iframe
                ref={iframeRef}
                id="videoIframe"
                className={styles["video-iframe"]}
                src={videoSource}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </div>
      </div>

      <svg
        className={styles["bg-shape"]}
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
    </div>
  );
}
