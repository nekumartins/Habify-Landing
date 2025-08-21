// js/main.js - Main application logic and interactions

class HabifyApp {
  constructor() {
    this.init();
  }

  init() {
    this.setupSmoothScrolling();
    this.setupScrollAnimations();
    this.setupNavbarEffects();
    this.setupImageLazyLoading();
    this.setupAnalytics();
  }

  // Smooth scrolling for navigation links
  setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar

          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      });
    });
  }

  // Intersection Observer for scroll animations
  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll(
      ".feature-card, .screenshot-item, .section-title, .section-description"
    );
    animateElements.forEach((el) => {
      el.classList.add("animate-on-scroll");
      observer.observe(el);
    });
  }

  // Navbar effects on scroll
  setupNavbarEffects() {
    const navbar = document.querySelector(".navbar");
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      // Add/remove backdrop blur based on scroll position
      if (currentScrollY > 100) {
        navbar.style.background = "rgba(0, 0, 0, 0.9)";
        navbar.style.backdropFilter = "blur(20px)";
      } else {
        navbar.style.background = "rgba(0, 0, 0, 0.7)";
        navbar.style.backdropFilter = "blur(10px)";
      }

      // Hide/show navbar on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        navbar.style.transform = "translateY(-100%)";
      } else {
        navbar.style.transform = "translateY(0)";
      }

      lastScrollY = currentScrollY;
    });

    // Add transition to navbar
    navbar.style.transition = "all 0.3s ease-in-out";
  }

  // Lazy loading for images
  setupImageLazyLoading() {
    const images = document.querySelectorAll("img");

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;

          // Add loading animation
          img.style.opacity = "0";
          img.style.transform = "scale(0.8)";
          img.style.transition = "all 0.3s ease-out";

          img.onload = () => {
            img.style.opacity = "1";
            img.style.transform = "scale(1)";
          };

          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  // Simple analytics tracking
  setupAnalytics() {
    // Track download button clicks
    const downloadButtons = document.querySelectorAll(".download-btn");
    downloadButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.trackEvent("download_clicked", {
          button_location: btn.closest("section")?.id || "unknown",
        });
      });
    });

    // Track section views
    const sections = document.querySelectorAll("section[id]");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            this.trackEvent("section_viewed", {
              section: entry.target.id,
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Simple event tracking function
  trackEvent(eventName, properties = {}) {
    // In a real app, you'd send this to your analytics service
    console.log("Analytics Event:", eventName, properties);

    // Example: Google Analytics 4
    if (typeof gtag !== "undefined") {
      gtag("event", eventName, properties);
    }
  }

  // Utility method to add Easter eggs
  addEasterEggs() {
    // Konami code Easter egg
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

    document.addEventListener("keydown", (e) => {
      konamiCode.push(e.keyCode);

      if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
      }

      if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        this.triggerEasterEgg();
        konamiCode = [];
      }
    });

    // Click counter Easter egg
    let clickCount = 0;
    const logo = document.querySelector(".hero__logo");

    if (logo) {
      logo.addEventListener("click", () => {
        clickCount++;
        if (clickCount === 7) {
          this.triggerEasterEgg();
          clickCount = 0;
        }
      });
    }
  }

  triggerEasterEgg() {
    // Add rainbow animation to the page
    const style = document.createElement("style");
    style.textContent = `
      @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
      }
      .easter-egg-active {
        animation: rainbow 2s linear infinite;
      }
    `;
    document.head.appendChild(style);

    document.body.classList.add("easter-egg-active");

    // Show a fun message
    const message = document.createElement("div");
    message.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 200, 83, 0.9);
      color: white;
      padding: 20px;
      border-radius: 10px;
      font-size: 18px;
      z-index: 1000;
      text-align: center;
    `;
    message.textContent =
      "🎉 You found the Easter egg! Welcome to the Habify family! 🎉";
    document.body.appendChild(message);

    setTimeout(() => {
      document.body.classList.remove("easter-egg-active");
      message.remove();
      style.remove();
    }, 3000);
  }
}

// Performance monitoring
class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.init();
  }

  init() {
    this.measurePageLoad();
    this.measureScrollPerformance();
  }

  measurePageLoad() {
    window.addEventListener("load", () => {
      const perfData = performance.getEntriesByType("navigation")[0];
      this.metrics.pageLoad = {
        domContentLoaded:
          perfData.domContentLoadedEventEnd -
          perfData.domContentLoadedEventStart,
        fullLoad: perfData.loadEventEnd - perfData.loadEventStart,
        totalTime: perfData.loadEventEnd - perfData.fetchStart,
      };
      console.log("Page Performance:", this.metrics.pageLoad);
    });
  }

  measureScrollPerformance() {
    let isScrolling = false;
    let scrollCount = 0;

    window.addEventListener("scroll", () => {
      if (!isScrolling) {
        isScrolling = true;
        scrollCount++;

        requestAnimationFrame(() => {
          isScrolling = false;
        });
      }
    });

    // Log scroll performance every 10 seconds
    setInterval(() => {
      if (scrollCount > 0) {
        console.log(`Scroll events in last 10s: ${scrollCount}`);
        scrollCount = 0;
      }
    }, 10000);
  }
}

// Initialize the application when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const app = new HabifyApp();
  const perfMonitor = new PerformanceMonitor();

  // Add Easter eggs in development
  if (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  ) {
    app.addEasterEggs();
  }

  // Store instances globally for debugging
  window.habifyApp = app;
  window.perfMonitor = perfMonitor;
});

// Service Worker registration for PWA (if needed in future)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration);
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError);
      });
  });
}
