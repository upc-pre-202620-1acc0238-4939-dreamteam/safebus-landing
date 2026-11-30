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
  let seen = new WeakSet();
  const byElement = new WeakMap();
  let observer;
  let exitObserver;
  function reveal(element, delay = 0) {
    if (preference.matches || seen.has(element) || !element.animate) return;
    seen.add(element);
    if (element.contains(document.activeElement)) return;
    byElement.get(element)?.cancel();
    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(36px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 600,
        delay,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards",
      },
    );
    byElement.set(element, animation);
    active.add(animation);
    animation.finished.catch(() => {}).finally(() => active.delete(animation));
  }
  const hero = [
    ...document.querySelectorAll(".hero > div:first-child > *, .hero-art"),
  ];
  const targets = [
    ...hero,
    ...document.querySelectorAll(
      "main > .section > h2, .section-intro, .flow h3, .flow li, .flow .note, #benefits .card, .fleet-section .container > *, .tools .card, .offline, .pricing > *, .contact-intro, .app-access-card, .distribution-note, .contact-support > *, .footer-inner > *, .video-frame",
    ),
  ];
  hero.forEach((element, index) => reveal(element, index * 80));
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter(
            (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.15,
          )
          .forEach((entry, index) => reveal(entry.target, (index % 3) * 80));
      },
      { threshold: [0, 0.15], rootMargin: "0px 0px -72px 0px" },
    );
    // Re-arm only after a complete viewport exit, avoiding flicker at the reveal threshold.
    exitObserver = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => !entry.isIntersecting)
          .forEach((entry) => {
            seen.delete(entry.target);
            byElement.get(entry.target)?.cancel();
          });
      },
      { threshold: 0 },
    );
    if (!preference.matches)
      targets.forEach((element) => {
        exitObserver.observe(element);
        observer.observe(element);
      });
  }
  preference.addEventListener("change", (event) => {
    observer?.disconnect();
    exitObserver?.disconnect();
    active.forEach((animation) => animation.cancel());
    seen = new WeakSet();
    if (!event.matches)
      targets.forEach((element) => {
        exitObserver?.observe(element);
        observer?.observe(element);
      });
  });
  // Keyboard users should never focus an element while its entry is transparent.
  document.addEventListener("focusin", () =>
    active.forEach((animation) => animation.finish()),
  );

  // Keep the entire illustrated journey alive only while it is visible.
  // A real pause control also serves users who prefer less motion without an OS setting.
  const scene = document.querySelector(".hero-scene");
  const toggle = scene?.querySelector(".scene-toggle");
  if (scene && toggle) {
    let paused = false;
    let visible = true;
    const pauseLabel = toggle.textContent;
    const playLabel = toggle.dataset.playLabel;
    function updateScene() {
      scene.dataset.motion =
        !paused && visible && !document.hidden && !preference.matches
          ? "running"
          : "paused";
      toggle.hidden = preference.matches;
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.textContent = paused ? playLabel : pauseLabel;
    }
    toggle.addEventListener("click", () => {
      paused = !paused;
      updateScene();
    });
    preference.addEventListener("change", updateScene);
    document.addEventListener("visibilitychange", updateScene);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        updateScene();
      }).observe(scene);
    }
    updateScene();
  }
})();
