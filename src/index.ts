import { chromium } from "playwright";

function getRootDomain(hostname: string) {
  const parts = hostname.toLowerCase().split(".");
  if (parts.length <= 2) return hostname.toLowerCase();
  return parts.slice(-2).join(".");
}

function isAllowedDomain(url: string, rootDomain: string) {
  const hostname = new URL(url).hostname.toLowerCase();
  return (
    hostname === rootDomain ||
    hostname.endsWith("." + rootDomain)
  );
}



async function main() {
  const url = process.argv[2];
  if (!url) throw new Error("Usage: npm start -- <url>");
  const currentPageURL = new URL(url).hostname;
  const rootDomain = getRootDomain(currentPageURL)
  const sameSiteLinks = new Set();
  console.log(rootDomain)

  const browser = await chromium.launch({
    headless: true
  });
  const page = await browser.newPage();

  page.on("pageerror", e => console.log("JS error:", e.message));
  page.on("response", r => {
    if (r.status() >= 400) console.log(r.status(), r.url());
  });

  await page.goto(url)
  await page.waitForLoadState()
  const links = await page.locator('a[href]').evaluateAll(anchors =>
    anchors.map(anchor => anchor.getAttribute("href"))
  );

  links.map((link: string) => {
    if (link.startsWith('http')) {
      let parsedLink = new URL(link).origin;
      if (isAllowedDomain(parsedLink, rootDomain)) {
        sameSiteLinks.add(parsedLink)
      }
    }
  })


  
  await browser.close();
}

main();