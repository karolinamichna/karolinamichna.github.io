/* ==========================================================================
   Karolina Michna — Portfolio
   Vanilla JavaScript, no dependencies.
   ========================================================================== */

(function () {
  "use strict";

  // Flag that JS is running so CSS can enable reveal animations
  // (content stays visible if JavaScript is disabled).
  document.documentElement.classList.add("js");

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  /* ---------- Header shadow on scroll ---------- */
  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close the menu after choosing a link, pressing Escape or clicking outside
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", function (e) {
    if (menu.classList.contains("is-open") && !header.contains(e.target)) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* ---------- Highlight the nav link of the section in view ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function setActiveLink() {
    if (!sections.length) return;
    const offset = window.innerHeight * 0.35;
    let current = sections[0].id;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top - offset <= 0) {
        current = section.id;
      }
    });

    // At the very bottom of the page, the last section is active
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
      current = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    });
  }

  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });

  /* ---------- Reveal elements as they scroll into view ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          // Remove the stagger delay once revealed so hover effects respond instantly
          entry.target.addEventListener("transitionend", function () {
            entry.target.style.transitionDelay = "";
          }, { once: true });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    // Small stagger for siblings revealed together (e.g. project cards)
    revealEls.forEach(function (el) {
      const siblings = Array.from(el.parentElement.children).filter(function (c) {
        return c.classList.contains("reveal");
      });
      const index = siblings.indexOf(el);
      el.style.transitionDelay = Math.min(index, 5) * 80 + "ms";
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Project photo galleries ---------- */
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    const track = gallery.querySelector(".gallery-track");
    const slides = track.querySelectorAll(".gallery-slide");
    const prev = gallery.querySelector(".gallery-btn--prev");
    const next = gallery.querySelector(".gallery-btn--next");
    const dotsWrap = gallery.querySelector(".gallery-dots");

    if (slides.length < 2) {
      prev.hidden = next.hidden = true;
      return;
    }

    const dots = Array.from(slides).map(function () {
      const dot = document.createElement("span");
      dotsWrap.appendChild(dot);
      return dot;
    });

    function current() {
      return Math.round(track.scrollLeft / track.clientWidth);
    }

    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: i * track.clientWidth });
    }

    function update() {
      const i = current();
      dots.forEach(function (d, j) { d.classList.toggle("is-active", j === i); });
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    }

    prev.addEventListener("click", function () { goTo(current() - 1); });
    next.addEventListener("click", function () { goTo(current() + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current() - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(current() + 1); }
    });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* ---------- Art scroller ---------- */
  const artTrack = document.querySelector(".art-track");

  if (artTrack) {
    const artPrev = document.querySelector(".art-btn--prev");
    const artNext = document.querySelector(".art-btn--next");
    const artBar = document.querySelector(".art-progress span");

    function updateArt() {
      const max = artTrack.scrollWidth - artTrack.clientWidth;
      const pos = artTrack.scrollLeft;
      artPrev.disabled = pos <= 2;
      artNext.disabled = pos >= max - 2;
      const visible = artTrack.clientWidth / artTrack.scrollWidth;
      artBar.style.width = (max > 0 ? visible + (1 - visible) * (pos / max) : 1) * 100 + "%";
    }

    artPrev.addEventListener("click", function () {
      artTrack.scrollBy({ left: -artTrack.clientWidth * 0.8 });
    });
    artNext.addEventListener("click", function () {
      artTrack.scrollBy({ left: artTrack.clientWidth * 0.8 });
    });
    artTrack.addEventListener("keydown", function (e) {
      if (e.target !== artTrack) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); artTrack.scrollBy({ left: -artTrack.clientWidth * 0.8 }); }
      if (e.key === "ArrowRight") { e.preventDefault(); artTrack.scrollBy({ left: artTrack.clientWidth * 0.8 }); }
    });
    artTrack.addEventListener("scroll", updateArt, { passive: true });
    window.addEventListener("resize", updateArt);
    window.addEventListener("load", updateArt);
    updateArt();
  }

  /* ---------- Art lightbox ---------- */
  const lightbox = document.querySelector(".lightbox");
  const artItems = Array.from(document.querySelectorAll(".art-item"));

  if (lightbox && artItems.length && typeof lightbox.showModal === "function") {
    const media = lightbox.querySelector(".lightbox-media");
    const caption = lightbox.querySelector(".lightbox-caption");
    let index = 0;

    function show(i) {
      index = (i + artItems.length) % artItems.length;
      const item = artItems[index];
      const visual = item.querySelector(".art-open").firstElementChild;
      media.innerHTML = "";
      media.appendChild(visual.cloneNode(true));
      caption.innerHTML = item.querySelector("figcaption").innerHTML;
    }

    artItems.forEach(function (item, i) {
      item.querySelector(".art-open").addEventListener("click", function () {
        show(i);
        lightbox.showModal();
      });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", function () { lightbox.close(); });
    lightbox.querySelector(".lightbox-nav--prev").addEventListener("click", function () { show(index - 1); });
    lightbox.querySelector(".lightbox-nav--next").addEventListener("click", function () { show(index + 1); });

    lightbox.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });

    // Click on the dark background closes the viewer
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
