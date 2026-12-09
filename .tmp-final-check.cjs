const { chromium } = require("playwright");

const targets = [
  { name: "desktop-en", url: "http://localhost:3000/en", width: 1440, height: 1000 },
  { name: "mobile-en", url: "http://localhost:3000/en", width: 390, height: 844 },
  { name: "desktop-te", url: "http://localhost:3000/te", width: 1440, height: 1000 },
  { name: "mobile-te", url: "http://localhost:3000/te", width: 390, height: 844 },
];

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const report = [];

  for (const target of targets) {
    const context = await browser.newContext({
      viewport: { width: target.width, height: target.height },
    });
    const page = await context.newPage();
    const errors = [];

    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(String(error)));

    await page.goto(target.url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(80);
    }
    await page.waitForTimeout(900);

    const metrics = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      const h2s = [...document.querySelectorAll("h2")].map((h) => h.textContent.trim());
      const images = [...document.images]
        .filter((image) => image.currentSrc.includes("/images/"))
        .map((image) => ({
          file: image.currentSrc.split("%2F").slice(-1)[0].split("&")[0],
          natural: `${image.naturalWidth}x${image.naturalHeight}`,
          complete: image.complete && image.naturalWidth > 0,
        }));
      const overflow = [...document.querySelectorAll("main *")]
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.right > window.innerWidth + 2 || rect.left < -2;
        })
        .slice(0, 6)
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return `${element.tagName}.${String(element.className).slice(0, 50)} [${Math.round(rect.left)}, ${Math.round(rect.right)}]`;
        });

      return {
        lang: document.documentElement.lang,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        scrollHeight: document.documentElement.scrollHeight,
        h1Text: h1 ? h1.textContent.trim() : null,
        h1Font: h1 ? getComputedStyle(h1).fontFamily : null,
        h2Count: h2s.length,
        h2s,
        images,
        overflow,
      };
    });

    report.push({ name: target.name, metrics, errors });
    await context.close();
  }

  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})();
