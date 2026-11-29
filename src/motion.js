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
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 420,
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
  hero.forEach((element, index) => reveal(element, index * 55));
  if (!preference.matches && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            reveal(entry.target, Math.min(index % 3, 2) * 55);
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.08 },
    );
    // Avoid nested animations (e.g. a whole flow card and its individual steps).
    document
      .querySelectorAll(
        "main > .section > h2, .section-intro, .flow h3, .flow li, .flow .note, #benefits .card, .fleet-section .container > *, .tools .card, .offline, .pricing > *, .contact .container > *, .footer-inner > *, .video-frame",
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
