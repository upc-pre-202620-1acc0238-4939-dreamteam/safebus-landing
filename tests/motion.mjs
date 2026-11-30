import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createApp } from "../server.mjs";
const server = createApp({ dbPath: ":memory:" });
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ reducedMotion: "no-preference" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    window.revealCounts = new WeakMap();
    const original = Element.prototype.animate;
    Element.prototype.animate = function (frames, options) {
      if (options?.duration === 600)
        window.revealCounts.set(this, (window.revealCounts.get(this) || 0) + 1);
      return original.call(this, frames, options);
    };
  });
  await page.goto(`${base}/en/`);
  for (const selector of [".hero-bus", ".hero-road", ".hero-shield"]) {
    assert.ok(
      await page
        .locator(selector)
        .evaluate((el) =>
          el.getAnimations().some((a) => a.playState === "running"),
        ),
      `${selector} animates`,
    );
  }
  const toggle = page.locator(".scene-toggle");
  await toggle.click();
  assert.equal(await toggle.textContent(), "Play animation");
  assert.equal(
    await page
      .locator(".hero-phone .case")
      .first()
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  assert.equal(
    await page.locator(".hero-scene").getAttribute("data-motion"),
    "paused",
  );
  assert.ok(
    await page
      .locator(".hero-bus")
      .evaluate((el) =>
        el.getAnimations().every((a) => a.playState === "paused"),
      ),
  );
  await toggle.click();
  assert.equal(await toggle.textContent(), "Pause animation");
  assert.ok(
    await page
      .locator(".hero-phone")
      .evaluate((el) => el.getAnimations().length > 0),
    "Hero animates",
  );
  await page.locator(".price-card").scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => document.querySelector(".hero-scene").dataset.motion === "paused",
  );
  await page.waitForFunction(() =>
    document.querySelector("header").classList.contains("is-scrolled"),
  );
  await page.waitForFunction(
    () => document.querySelector(".price-card").getAnimations().length === 0,
  );
  assert.equal(
    await page
      .locator(".price-card")
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const selector of [
      "#benefits .card",
      ".price-card",
      "#contact-form",
    ]) {
      const target = page.locator(selector).first();
      for (let visit = 0; visit < 3; visit++) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.evaluate(
          () =>
            new Promise((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(resolve)),
            ),
        );
        const before = await target.evaluate(
          (el) => window.revealCounts.get(el) || 0,
        );
        await target.evaluate((el) =>
          el.scrollIntoView({ behavior: "instant", block: "center" }),
        );
        await page.waitForFunction(
          ({ selector, before }) =>
            (window.revealCounts.get(document.querySelector(selector)) || 0) >
            before,
          { selector, before },
        );
        await page.waitForFunction(
          (selector) =>
            document.querySelector(selector).getAnimations().length === 0,
          selector,
        );
        assert.equal(
          await target.evaluate((el) => getComputedStyle(el).opacity),
          "1",
        );
      }
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/es/`);
  assert.equal(await toggle.textContent(), "Pausar animación");
  await toggle.click();
  assert.equal(await toggle.textContent(), "Reproducir animación");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => document.getAnimations().length === 0);
  assert.equal(await toggle.isVisible(), false);
  await page.locator("#contact-form input").first().focus();
  assert.equal(
    await page
      .locator("#contact-form")
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  const beforePreferenceRestore = await page
    .locator("#benefits .card")
    .first()
    .evaluate((el) => window.revealCounts.get(el) || 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page
    .locator("#benefits .card")
    .first()
    .evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
  // Assert that a new reveal started, even if third-party frames delayed the poll.
  await page.waitForFunction(
    (before) =>
      (window.revealCounts.get(document.querySelector("#benefits .card")) ||
        0) > before,
    beforePreferenceRestore,
  );
  assert.deepEqual(errors, []);
  await context.close();

  const plain = await browser.newContext({ javaScriptEnabled: false });
  const noJS = await plain.newPage();
  await noJS.goto(`${base}/es/`);
  for (const selector of [
    "h1",
    "#benefits .card",
    ".price-card",
    "#contact-form",
  ]) {
    assert.equal(
      await noJS
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).opacity),
      "1",
      `${selector} visible without JS`,
    );
  }
  await noJS.locator(".terms-link").click();
  assert.match(noJS.url(), /\/es\/terms\/$/);
  await plain.close();
  console.log(
    "PASS: hero motion, scroll reveal completion, glass header, live reduced-motion preference, keyboard visibility, no-JS content and legal navigation.",
  );
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
