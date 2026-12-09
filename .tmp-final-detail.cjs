const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(800);

  const result = await page.evaluate(() => {
    const details = [...document.querySelectorAll("main *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.right > window.innerWidth + 2 || rect.left < -2;
      })
      .slice(0, 12)
      .map((element) => {
        const rect = element.getBoundingClientRect();
        const parent = element.parentElement;
        const parentRect = parent.getBoundingClientRect();
        return {
          tag: element.tagName,
          cls: String(element.className).slice(0, 90),
          rect: [Math.round(rect.left), Math.round(rect.right), Math.round(rect.width)],
          parent: `${parent.tagName}.${String(parent.className).slice(0, 60)}`,
          parentRect: [Math.round(parentRect.left), Math.round(parentRect.right), Math.round(parentRect.width)],
          overflowParent: getComputedStyle(parent).overflow,
        };
      });

    const images = [...document.images].map((image) => ({
      src: decodeURIComponent(image.currentSrc.split("?")[0]).split("/").slice(-1)[0],
      natural: `${image.naturalWidth}x${image.naturalHeight}`,
      rendered: `${Math.round(image.getBoundingClientRect().width)}x${Math.round(image.getBoundingClientRect().height)}`,
      complete: image.complete && image.naturalWidth > 0,
    }));

    const appsCard = document.querySelector("main section:nth-of-type(6) .rounded-\\[2rem\\]");
    return {
      images,
      details,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      appsCardWidth: appsCard ? Math.round(appsCard.getBoundingClientRect().width) : null,
    };
  });

  console.log(JSON.stringify(result, null, 2));
  await browser.close();
})();
