document.addEventListener('DOMContentLoaded', () => {
  console.log("✅ final.js loaded and DOM ready!");

  // =====================
  // Video Section Scroll Effect
  // =====================
  const videoSection = document.querySelector('.video-section');
  const videoFrame = document.querySelector('.video-frame-outer');
  const overlay = document.querySelector('.overlay-image');

  if (videoSection && videoFrame && overlay) {
    window.addEventListener('scroll', () => {
      const screenWidth = window.innerWidth;

      if (screenWidth >= 1024) {
        const sectionTop = videoSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight * 0.4 && sectionTop > -videoSection.offsetHeight * 0.6) {
          videoFrame.style.transform = 'scale(1.2)';
          overlay.style.filter = 'brightness(100%)';
        } else {
          videoFrame.style.transform = 'scale(1)';
          overlay.style.filter = 'brightness(50%)';
        }
      } else {
        videoFrame.style.transform = 'scale(1)';
        overlay.style.filter = 'brightness(50%)';
      }
    });
  }

  // =====================
  // 2-Bounce Button Animation
  // =====================
  const button = document.querySelector('.esop-cta-button');
  if (button) {
    const span = button.querySelector('span');
    const img = button.querySelector('img');

    function bounce() {
      span.classList.remove('bounce-text');
      img.classList.remove('bounce-icon');
      void span.offsetWidth;
      void img.offsetWidth;
      span.classList.add('bounce-text');
      img.classList.add('bounce-icon');
    }

    button.addEventListener('mouseenter', bounce);
    button.addEventListener('mouseleave', bounce);

    span.addEventListener('animationend', () => span.classList.remove('bounce-text'));
    img.addEventListener('animationend', () => img.classList.remove('bounce-icon'));
  }

  // =====================
  // Stakeholder Tabs
  // =====================
  const tabs = document.querySelectorAll('.stakeholder-tab, .tab-button');
  const contentWrappers = document.querySelectorAll('.content-text-wrapper');

  if (tabs.length && contentWrappers.length) {
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        contentWrappers.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        if (contentWrappers[index]) contentWrappers[index].classList.add('active');
      });
    });
  }

  // =====================
  // Navbar / Mobile Menu
  // =====================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');

  if (hamburgerBtn && mobileNav && mobileOverlay) {
    const closeMenu = () => {
      mobileNav.classList.remove('open');
      hamburgerBtn.classList.remove('is-active');
      mobileOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        mobileNav.classList.add('open');
        hamburgerBtn.classList.add('is-active');
        mobileOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });

    document.querySelectorAll('.mobile-links a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    mobileOverlay.addEventListener('click', closeMenu);

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileNav.classList.contains('open')) closeMenu();
    });
  }

  // =====================
  // Video Play Button
  // =====================
  const playButton = document.getElementById('playButton');
  const videoOverlay = document.getElementById('videoOverlay');
  const videoIframe = document.getElementById('videoIframe');
  const videoSource = "https://www.youtube.com/embed/cpoXLj24BDY?autoplay=1&mute=0&controls=1";

  if (playButton && videoOverlay && videoIframe) {
    playButton.addEventListener('click', () => {
      videoIframe.src = videoSource;
      videoOverlay.style.opacity = '0';
      setTimeout(() => {
        videoOverlay.style.display = 'none';
        videoIframe.style.display = 'block';
      }, 500);
    });
  }

  // =====================
  // Accordion
  // =====================
  const accordion = document.getElementById('accordion');
  if (accordion) {
    const items = accordion.querySelectorAll('.accordion-item');

    function toggleContent(item, open) {
      const content = item.querySelector('.accordion-item__content');
      const iconSpan = item.querySelector('.header__icon');
      if (!content || !iconSpan) return;

      if (open) {
        item.classList.add('is-open');
        content.style.maxHeight = content.scrollHeight + 44 + 'px';
        iconSpan.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H5v-2h14v2z"/></svg>`;
      } else {
        item.classList.remove('is-open');
        content.style.maxHeight = '0';
        iconSpan.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`;
      }
    }

    items.forEach(item => {
      const header = item.querySelector('.accordion-item__header');
      header?.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        items.forEach(other => toggleContent(other, false));
        if (!isOpen) toggleContent(item, true);
      });
    });

    toggleContent(items[0], true);
  }

  // =====================
  // Testimonials Marquee
  // =====================
  const testimonialGrid = document.querySelector('.testimonial-grid');
  if (testimonialGrid) {
    // ... keep your marquee logic here ...
  }

  // =====================
  // Choose & Benefits Sticky Offset
  // =====================
  const chooseContainer = document.querySelector('.choose-sticky-container');
  const chooseSection = document.querySelector('.choose-section');
  const benefitsSection = document.querySelector('.benefits-section');

  if (chooseContainer && chooseSection && benefitsSection) {
    const updateChooseOffset = () => {
      const h = Math.ceil(chooseSection.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--choose-height', `${h}px`);
      benefitsSection.style.marginTop = `-${h}px`;
    };
    updateChooseOffset();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateChooseOffset, 120);
    });
  }
});
