"use client";

import { useEffect } from "react";

export default function Questions() {
  useEffect(() => {
    const accordion = document.getElementById("accordion");
    if (!accordion) return;

    const items = accordion.querySelectorAll(".accordion-item");

    function toggleContent(item, open) {
      const content = item.querySelector(".accordion-item__content");
      const iconSpan = item.querySelector(".header__icon");

      if (open) {
        item.classList.add("is-open");
        content.style.maxHeight = content.scrollHeight + 44 + "px";
        iconSpan.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 13H5v-2h14v2z"/>
          </svg>`;
      } else {
        item.classList.remove("is-open");
        content.style.maxHeight = "0";
        iconSpan.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>`;
      }
    }

    items.forEach((item) => {
      const header = item.querySelector(".accordion-item__header");
      header.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach((other) => toggleContent(other, false));
        if (!isOpen) toggleContent(item, true);
      });
    });

    // Open the first accordion by default
    if (items.length > 0) toggleContent(items[0], true);

    // Cleanup listeners when unmounted (important in React)
    return () => {
      items.forEach((item) => {
        const header = item.querySelector(".accordion-item__header");
        header?.replaceWith(header.cloneNode(true));
      });
    };
  }, []);

  return (
    <section className="questions-section">
      <div className="questions-section__wrapper">
        <header className="questions-header">
          <div className="questions-header-tag-container header-tag-container">
            <span className="questions-header-tag-text">FAQ'S</span>
          </div>
          <h1 className="questions-header-title">
            Frequently Asked Questions
          </h1>
          <p className="questions-header-subtitle">
            Everything you need to know about ESOP Guardian and ESOP management.
            Can't find the answer you're looking for? Feel free to reach out to
            our team.
          </p>
        </header>

        <div className="questions-section__accordion" id="accordion">
          {/* Accordion Items */}
          <div className="accordion-item is-open">
            <div className="accordion-item__container">
              <div className="accordion-item__header" role="button" tabIndex={0}>
                <span className="header__question-text">
                  What is an ESOP and how does it work?
                </span>
                <span className="header__icon icon--minus">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 13H5v-2h14v2z" />
                  </svg>
                </span>
              </div>
              <div className="accordion-item__content" style={{ maxHeight: 300 }}>
                <p className="content__text">
                  An Employee Stock Option Plan (ESOP) allows employees to gain
                  ownership in the company through stock options. After a vesting
                  period, employees can buy shares at a set price, aligning their
                  interests with the company's growth and aiding in talent
                  retention.
                </p>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-item__container">
              <div className="accordion-item__header" role="button" tabIndex={0}>
                <span className="header__question-text">
                  How quickly can I set up an ESOP scheme with ESOP Guardian?
                </span>
                <span className="header__icon icon--plus">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </span>
              </div>
              <div className="accordion-item__content">
                <p className="content__text">
                  Our streamlined platform is designed for fast and seamless
                  onboarding. Depending on the complexity of your company's
                  structure, setup can typically be completed within a few days to
                  a week, much faster than traditional methods.
                </p>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-item__container">
              <div className="accordion-item__header" role="button" tabIndex={0}>
                <span className="header__question-text">
                  Is ESOP Guardian compliant with Indian regulations?
                </span>
                <span className="header__icon icon--plus">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </span>
              </div>
              <div className="accordion-item__content">
                <p className="content__text">
                  Yes, absolutely. ESOP Guardian is meticulously designed to
                  comply with the Companies Act, 2013, and all relevant SEBI/RBI
                  guidelines for ESOPs in India. We provide automated compliance
                  checks and reporting to keep you worry-free.
                </p>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-item__container">
              <div className="accordion-item__header" role="button" tabIndex={0}>
                <span className="header__question-text">
                  What is the cost of using ESOP Guardian?
                </span>
                <span className="header__icon icon--plus">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </span>
              </div>
              <div className="accordion-item__content">
                <p className="content__text">
                  Our pricing is based on your company's stage and number of
                  employees. We offer transparent, tiered pricing models designed
                  to scale with your growth, eliminating the high costs and hidden
                  fees associated with manual management.
                </p>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-item__container">
              <div className="accordion-item__header" role="button" tabIndex={0}>
                <span className="header__question-text">
                  Can employees track their ESOPs on the platform?
                </span>
                <span className="header__icon icon--plus">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </span>
              </div>
              <div className="accordion-item__content">
                <p className="content__text">
                  Yes, we provide a dedicated employee portal where team members
                  can view their grants, vesting schedules, exercise details, and
                  track the real-time value of their equity, fostering trust and
                  transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
