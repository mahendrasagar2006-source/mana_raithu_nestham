const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  const result = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("main > section")];
    const appsSection = sections.find((section) => section.textContent.includes("Useful apps and websites"));
    if (!appsSection) return { error: "apps section not found" };
    const card = appsSection.querySelector(".rounded-\\[2rem\\]");
    if (!card) return { error: "card not found" };

    const walk = (root) =>
      [...root.querySelectorAll("*")].map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName,
          cls: String(element.className).slice(0, 80),
          w: Math.round(rect.width),
          right: Math.round(rect.right),
          scrollW: element.scrollWidth,
          minW: getComputedStyle(element).minWidth,
          display: getComputedStyle(element).display,
        };
      }).filter((entry) => entry.w > 357 || entry.scrollW > 360);

    return { card: { w: Math.round(card.getBoundingClientRect().width) }, offenders: walk(card) };
  });

  console.log(JSON.stringify(result, null, 2));
  await browser.close();
})();
