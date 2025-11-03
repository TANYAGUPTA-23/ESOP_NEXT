"use client";
import Image from "next/image";
import styles from "./Impact.module.css";

export default function ImpactSection() {
  return (
    <section className={styles["impact-section"]}>
      <div className={styles["main-content"]}>
        {/* LEFT SIDE */}
        <div className={styles["left-side"]}>
          <div className={`${styles["impact-label"]} all-banners`}>
            Our Impact
          </div>
          <h1 className={styles["highlight"]}>
            Powering the Future of ESOPs Across India
          </h1>
          <p>
            From startups to unicorns — ESOP Guardian helps you launch, manage,
            and scale your employee equity programs <br /> seamlessly and
            compliantly.
          </p>

          <div className={styles["esop-cta-wrapper"]}>
            <a href="#" className={`${styles["esop-cta-button"]} all-btns`}>
              <span>Generate Your ESOP — Free</span>
              <Image
                src="/assets/arrow-right.svg"
                alt="Arrow Right"
                width={20}
                height={20}
              />
            </a>

            <div className={styles["avatars"]}>
              <div className={styles["avatar"]}>
                <Image
                  src="/assets/i1.jpg"
                  alt="User 1"
                  width={40}
                  height={40}
                />
              </div>
              <div className={styles["avatar"]}>
                <Image
                  src="/assets/i2.jpg"
                  alt="User 2"
                  width={40}
                  height={40}
                />
              </div>
              <div className={styles["avatar"]}>
                <Image
                  src="/assets/i3.jpg"
                  alt="User 3"
                  width={40}
                  height={40}
                />
              </div>
              <div className={`${styles["avatar"]} ${styles["count"]}`}>
                8M
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className={styles["right-side"]}>
          {[
            {
              title: "SCHEMES GENERATED",
              subtitle: "In 2025",
              value: "2 Million",
              desc: "Legally compliant ESOP schemes created in minutes",
            },
            {
              title: "EMPLOYEES BENEFITTED",
              subtitle: "All Time",
              value: "18,000+",
              desc: "Across funded startups, scale-ups & unicorns",
            },
            {
              title: "ESOP VALUE ENABLED",
              subtitle: "₹ INR",
              value: "₹500 Cr+",
              desc: "Equity pool managed via our platform",
            },
          ].map((stat, index) => (
            <div key={index} className={styles["stat-card-outer"]}>
              <div className={styles["stat-card"]}>
                <div className={styles["stat-header"]}>
                  <h3>{stat.title}</h3>
                  <span>{stat.subtitle}</span>
                </div>
                <div className={styles["stat-value"]}>{stat.value}</div>
                <p className={styles["stat-description"]}>{stat.desc}</p>
              </div>
            </div>
          ))}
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
    </section>
  );
}
