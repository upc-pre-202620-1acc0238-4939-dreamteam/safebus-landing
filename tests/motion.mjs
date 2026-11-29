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
  await page.goto(`${base}/en/`);
  assert.ok(
    await page
      .locator(".hero-phone")
      .evaluate((el) => el.getAnimations().length > 0),
    "Hero animates",
  );
  await page.locator(".price-card").scrollIntoViewIfNeeded();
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
  await page.goto(`${base}/es/`);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => document.getAnimations().length === 0);
  await page.locator("#contact-form input").first().focus();
  assert.equal(
    await page
      .locator("#contact-form")
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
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
