const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      // threshold:0 fires as soon as ANY part of the section intersects, so it
      // works for sections of any height. (A positive threshold like 0.16 is
      // geometrically unsatisfiable for sections taller than viewport/0.16 —
      // e.g. the tall Memory/Security sections on mobile — leaving them stuck
      // at opacity:0 forever, which reads as a huge blank gap while scrolling.)
      threshold: 0,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  reveals.forEach((section, index) => {
    section.style.transitionDelay = `${Math.min(index * 60, 180)}ms`;
    observer.observe(section);
  });
} else {
  reveals.forEach((section) => section.classList.add("is-visible"));
}

// Copy the .deb install command to clipboard with a brief "Copied!" flash.
function copyInstallCmd(event) {
  event.preventDefault();
  var box = event.currentTarget;
  var code = box.querySelector("code");
  var label = box.querySelector(".install-cmd-copy");
  if (!code || !label) return;
  var original = label.textContent;
  var cmd = code.textContent.trim();
  var done = function () {
    box.classList.add("copied");
    label.textContent = "Copied!";
    setTimeout(function () {
      box.classList.remove("copied");
      label.textContent = original;
    }, 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cmd).then(done).catch(function () {
      label.textContent = "Press Ctrl+C";
    });
  } else {
    // Fallback for older browsers
    var ta = document.createElement("textarea");
    ta.value = cmd;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (_) { label.textContent = "Press Ctrl+C"; }
    document.body.removeChild(ta);
  }
}

/* Nav overflow affordance. The header pill fits all 12 links at normal desktop widths
   (styles.css trims the nav type + gaps), but narrow/scaled displays fall back to internal
   horizontal scroll. Toggle `.is-overflowing` so the right edge fades to signal more links,
   and `.is-scroll-end` to drop that fade once the user has scrolled to the last one.
   Guarded to the pill nav, so it's a no-op on the docs page (.docs-header .site-nav). */
(function () {
  const nav = document.querySelector(".site-header .site-nav");
  if (!nav) return;
  const sync = function () {
    const overflow = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle("is-overflowing", overflow > 1);
    nav.classList.toggle("is-scroll-end", nav.scrollLeft >= overflow - 1);
  };
  sync();
  nav.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  if ("ResizeObserver" in window) new ResizeObserver(sync).observe(nav);
})();
