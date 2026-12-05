"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-nav");
const navigationLinks = Array.from(document.querySelectorAll(".nav-link"));
const pageSections = Array.from(document.querySelectorAll("main section[id]"));
const backToTopButton = document.querySelector(".back-to-top-floating");
const lightbox = document.querySelector("#gallery-lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const statusMessage = document.querySelector("#status-message");

const contactEmail = "emycallistus@gmail.com";
const emailSubject = "Hello Chukwuemeka";
const emailBody = `Hi Chukwuemeka,

I came across your portfolio and would love to connect.

Best regards,
[Your Name]`;
const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const emailContactUrl = isMobileDevice
  ? `mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
  : `https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=cm&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

document.querySelectorAll("[data-email-contact]").forEach((link) => {
  link.href = emailContactUrl;
  if (isMobileDevice) {
    link.removeAttribute("target");
  } else {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

function setActiveNavigation(sectionId) {
  navigationLinks.forEach((link) => {
    const isCurrentSection = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isCurrentSection);
    if (isCurrentSection) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  siteNavigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  siteNavigation.classList.toggle("is-open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveNavigation(link.getAttribute("href").slice(1));
    closeNavigation();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNavigation.classList.contains("is-open")) {
    closeNavigation();
    menuToggle.focus();
  }
});

if ("IntersectionObserver" in window) {
  let sectionObserver;

  function observeSections() {
    if (sectionObserver) {
      sectionObserver.disconnect();
    }

    const activeBandInset = Math.round(window.innerHeight * 0.4);
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavigation(entry.target.id);
        }
      });
    }, {
      rootMargin: `-${activeBandInset}px 0px -${activeBandInset}px 0px`,
      threshold: 0
    });

    pageSections.forEach((section) => sectionObserver.observe(section));
  }

  observeSections();
  window.addEventListener("resize", observeSections, { passive: true });
} else {
  window.addEventListener("scroll", () => {
    const activeSection = pageSections.reduce((active, section) => {
      return section.getBoundingClientRect().top <= window.innerHeight * 0.4 ? section : active;
    }, pageSections[0]);

    setActiveNavigation(activeSection.id);
  }, { passive: true });
}

function updateBackToTopVisibility() {
  backToTopButton.classList.toggle("is-visible", window.scrollY > 560);
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
});

document.querySelectorAll(".gallery-item").forEach((galleryButton) => {
  galleryButton.addEventListener("click", () => {
    const imagePath = galleryButton.dataset.lightboxSrc;
    const imageAlt = galleryButton.dataset.lightboxAlt;

    lightboxImage.src = imagePath;
    lightboxImage.alt = imageAlt;
    lightboxCaption.textContent = imageAlt;
    lightbox.showModal();
    lightboxClose.focus();
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  const activeImageButton = document.querySelector(".gallery-item:focus");
  if (activeImageButton) {
    activeImageButton.focus();
  }
});

document.querySelector("#cv-placeholder").addEventListener("click", () => {
  statusMessage.textContent = "The CV download link will be added when the document is available.";
});

document.querySelector("#current-year").textContent = new Date().getFullYear();