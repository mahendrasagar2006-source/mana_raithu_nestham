const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  const result = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("main > section")];
    const appsSection = sections.find((section) => section.textContent.includes("Useful apps and websites"));
    const card = appsSection.querySelector(".rounded-\\[2rem\\]");
    const grid = card.querySelector(".grid");
    const first = grid.children[0];

    const rows = [...first.querySelectorAll("*")].map((element) => {
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName,
        cls: String(element.className).slice(0, 70),
        w: Math.round(rect.width),
        scrollW: element.scrollWidth,
        display: getComputedStyle(element).display,
      };
    });

    const a = first.querySelector("a");
    const aRect = a.getBoundingClientRect();
    const flexKids = [...a.children].map((k) => {
      const r = k.getBoundingClientRect();
      return `${k.tagName}.${String(k.className).slice(0, 50)} w=${Math.round(r.width)} scrollW=${k.scrollWidth}`;
    });

    return {
      first: Math.round(first.getBoundingClientRect().width),
      a: Math.round(aRect.width),
      flexKids,
      rows,
    };
  });

  console.log(JSON.stringify(result, null, 2));
  await browser.close();
})();
