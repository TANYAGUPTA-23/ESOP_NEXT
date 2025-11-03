'use client';
import { useEffect } from "react";
import styles from "./Testimonal.module.css";

export default function Testimonials() {
  useEffect(() => {
  const testimonialGrid = document.querySelector(".testimonial-grid");

  if (testimonialGrid) {
    const originalTestimonialHTML = testimonialGrid.innerHTML;
    let testimonialMarqueeInitialized = false;

    const initTestimonialMarquee = () => {
      if (testimonialMarqueeInitialized || window.innerWidth <= 768) return;

      const cards = Array.from(testimonialGrid.querySelectorAll(".testimonial-card"));
      if (cards.length < 3) return;

      const cols = [document.createElement("div"), document.createElement("div"), document.createElement("div")];
      cols.forEach((c) => (c.className = "testimonials-column"));
      cards.forEach((card, idx) => {
        const targetCol = idx % 3;
        cols[targetCol].appendChild(card.cloneNode(true));
      });

      testimonialGrid.innerHTML = "";
      cols.forEach((col) => testimonialGrid.appendChild(col));
      testimonialGrid.classList.add("marquee-ready");

      cols.forEach((col, colIndex) => {
        const inner = document.createElement("div");
        inner.className = "testimonials-column-inner";

        const children = Array.from(col.children);
        children.forEach((child) => inner.appendChild(child));
        children.forEach((child) => inner.appendChild(child.cloneNode(true)));
        children.forEach((child) => inner.appendChild(child.cloneNode(true)));

        col.innerHTML = "";
        col.appendChild(inner);

        requestAnimationFrame(() => {
          const totalHeight = inner.scrollHeight;
          const singleSetHeight = totalHeight / 3;
          col.style.height = singleSetHeight + "px";
          col.style.overflow = "hidden";
          testimonialGrid.style.height = singleSetHeight + "px";
          inner.style.setProperty("--marquee-distance", singleSetHeight + "px");
          inner.style.setProperty("--marquee-duration", "15s");

          if (colIndex === 1) {
            inner.classList.add("marquee-up");
            inner.style.transform = "translateY(0)";
          } else {
            inner.classList.add("marquee-down");
            inner.style.transform = `translateY(${-singleSetHeight}px)`;
          }
        });
      });

      testimonialMarqueeInitialized = true;
      testimonialGrid.dataset.marqueeInit = "1";
    };

    const destroyTestimonialMarquee = () => {
      if (!testimonialMarqueeInitialized) return;
      testimonialGrid.innerHTML = originalTestimonialHTML;
      testimonialGrid.classList.remove("marquee-ready");
      testimonialGrid.style.height = "";
      delete testimonialGrid.dataset.marqueeInit;
      testimonialMarqueeInitialized = false;
    };

    initTestimonialMarquee();

    let testimonialResizeTimer = null;
    const handleResize = () => {
      clearTimeout(testimonialResizeTimer);
      testimonialResizeTimer = setTimeout(() => {
        if (window.innerWidth <= 768) {
          destroyTestimonialMarquee();
        } else {
          initTestimonialMarquee();
        }
      }, 150);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      destroyTestimonialMarquee();
      window.removeEventListener("resize", handleResize);
    };
  }
}, []);


  return (
    <section className="testimonal-section">
      <div className="testimonal-wrapper">
        <header className="questions-header">
          <div className="questions-header-tag-container header-tag-container">
            <span className="questions-header-tag-text">Testimonials</span>
          </div>
          <h1 className="questions-header-title">What Our Clients Say</h1>
          <p className="questions-header-subtitle">
            Real experiences from companies who transformed their ESOP management
          </p>
        </header>

              <div className="testimonial-grid">
        <div className="testimonial-card row-1-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user1.svg" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Riya Sharma</div>
                <div className="author-designation">CFO at TechStart</div>
              </div>
            </div>
            <p className="testimonial-text">
              ESOP Guardian revolutionized what used to be a cumbersome and
              complex legal process, turning it into a smooth and efficient
              experience for our entire team. Thanks to their expertise and
              support, we were able to successfully implement our ESOP scheme
              in...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-1-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user1.svg" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Riya Sharma</div>
                <div className="author-designation">CFO at TechStart</div>
              </div>
            </div>
            <p className="testimonial-text">
              ESOP Guardian revolutionized what used to be a cumbersome and
              complex legal process, turning it into a smooth and efficient
              experience for our entire team. Thanks to their expertise and
              support, we were able to successfully implement our ESOP scheme
              in...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-1-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user1.svg" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Riya Sharma</div>
                <div className="author-designation">CFO at TechStart</div>
              </div>
            </div>
            <p className="testimonial-text">
              ESOP Guardian revolutionized what used to be a cumbersome and
              complex legal process, turning it into a smooth and efficient
              experience for our entire team. Thanks to their expertise and
              support, we were able to successfully implement our ESOP scheme
              in...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-2-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user2.png" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Maya Patel</div>
                <div className="author-designation">
                  HR Director at FutureTech
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              Partnering with ESOP Guardian has completely reshaped our
              understanding of stock options and employee ownership. Their
              expert support and guidance made it incredibly easy to navigate
              the complex legal landscape, allowing us successfully launch...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-2-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user2.png" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Maya Patel</div>
                <div className="author-designation">
                  HR Director at FutureTech
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              Partnering with ESOP Guardian has completely reshaped our
              understanding of stock options and employee ownership. Their
              expert support and guidance made it incredibly easy to navigate
              the complex legal landscape, allowing us successfully launch...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-2-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user2.png" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Maya Patel</div>
                <div className="author-designation">
                  HR Director at FutureTech
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              Partnering with ESOP Guardian has completely reshaped our
              understanding of stock options and employee ownership. Their
              expert support and guidance made it incredibly easy to navigate
              the complex legal landscape, allowing us successfully launch...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-3-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user3.svg" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Jacob Brown</div>
                <div className="author-designation">
                  VP of Operations at GreenField
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              The expertise of ESOP Guardian truly transformed our company in
              ways we never anticipated. They took the complex process of
              establishing our Employee Stock Ownership Plan (ESOP) and
              streamlined it, enabling us to finalize everything in just a...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-3-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user3.svg" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Jacob Brown</div>
                <div className="author-designation">
                  VP of Operations at GreenField
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              The expertise of ESOP Guardian truly transformed our company in
              ways we never anticipated. They took the complex process of
              establishing our Employee Stock Ownership Plan (ESOP) and
              streamlined it, enabling us to finalize everything in just a...
            </p>
          </div>
        </div>
        <div className="testimonial-card row-3-card">
          <div className="testimonial-card-content">
            <div className="testimonial-author-info">
              <div className="author-image-wrapper">
                <div className="author-image">
                  <img src="./assets/user3.svg" alt="" />
                </div>
              </div>
              <div className="author-details">
                <div className="author-name">Jacob Brown</div>
                <div className="author-designation">
                  VP of Operations at GreenField
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              The expertise of ESOP Guardian truly transformed our company in
              ways we never anticipated. They took the complex process of
              establishing our Employee Stock Ownership Plan (ESOP) and
              streamlined it, enabling us to finalize everything in just a...
            </p>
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
          <linearGradient id="thinGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D8E7F2" stopOpacity={0} />
            <stop offset="50%" stopColor="#D8E7F2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D8E7F2" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect width={1200} height={4} fill="url(#thinGlow)" />
      </svg>
    </section>
  );
}
