// Progressive enhancement: content is never hidden by a CSS/JS initialization gate.
(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector("header");
  let scheduled = false;
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", scrollY > 16);
    scheduled = false;
  };
  updateHeader();
  addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateHeader);
      }
    },
    { passive: true },
  );

  const active = new Set();
  const seen = new WeakSet();
  let observer;
  function reveal(element, delay = 0) {
    if (preference.matches || seen.has(element) || !element.animate) return;
    seen.add(element);
    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 580,
        delay,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards",
      },
    );
    active.add(animation);
    animation.finished.catch(() => {}).finally(() => active.delete(animation));
  }
  const hero = [
    ...document.querySelectorAll(".hero > div:first-child > *, .hero-art"),
  ];
  hero.forEach((element, index) => reveal(element, index * 75));
  if (!preference.matches && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            reveal(entry.target, Math.min(index % 3, 2) * 75);
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.08 },
    );
    // Avoid nested animations (e.g. a whole flow card and its individual steps).
    document
      .querySelectorAll(
        "#benefits .card, .flow li, .fleet-section .container > *, .tools .card, .price-card, .contact-form",
      )
      .forEach((element) => observer.observe(element));
  }
  preference.addEventListener("change", (event) => {
    if (event.matches) {
      observer?.disconnect();
      active.forEach((animation) => animation.cancel());
    }
  });
  // Keyboard users should never focus an element while its entry is transparent.
  document.addEventListener("focusin", () =>
    active.forEach((animation) => animation.finish()),
  );
})();
