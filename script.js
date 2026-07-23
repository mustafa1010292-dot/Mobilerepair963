// ============================================================
// MOBILE REPAIR — BAGHLAN — shared site script
// ============================================================

// ---- CONFIG: edit these two lines to update the whole site ----
const WHATSAPP_NUMBER = "923140303073"; // no + and no leading 0
const DEFAULT_WHATSAPP_MESSAGE = "Hello, I want to ask about a mobile repair.";

/**
 * Builds a wa.me link with an optional prefilled message.
 */
function buildWhatsAppLink(message) {
  const text = encodeURIComponent(message || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Wires up every element with [data-whatsapp] to open WhatsApp,
 * using its data-message attribute if present.
 */
function initWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    const customMessage = el.getAttribute("data-message");
    el.setAttribute("href", buildWhatsAppLink(customMessage));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

/**
 * Mobile nav toggle — shows/hides the nav-links list on small screens.
 */
function initNavToggle() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  if (!header || !toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.textContent = isOpen ? "✕" : "☰";
  });

  // close menu after tapping a link (mobile)
  header.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });
}

/**
 * Marks the nav link matching the current page as active,
 * so aria-current="page" doesn't need to be hand-edited per file.
 */
function markActiveNavLink() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current) {
      link.setAttribute("aria-current", "page");
    }
  });
}

/**
 * Simple fade/slide-in reveal for elements with [data-reveal],
 * triggered once each is scrolled into view.
 */
function initScrollReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initWhatsAppLinks();
  initNavToggle();
  markActiveNavLink();
  initScrollReveal();
});
