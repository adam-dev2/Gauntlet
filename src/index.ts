import { chromium } from "playwright";
import type { Page } from "playwright";

const getRootDomain = (hostname: string) => {
  const parts = hostname.toLowerCase().split(".");
  if (parts.length <= 2) return hostname.toLowerCase();
  return parts.slice(-2).join(".");
}

const isAllowedDomain = (url: string, rootDomain: string) => {
  const hostname = new URL(url).hostname.toLowerCase();
  return (
    hostname === rootDomain ||
    hostname.endsWith("." + rootDomain)
  );
}

const getUrlsOfThisPage = async (page: Page, url: string): Promise<Set<string>> => {
  const sameSiteLinks = new Set<string>();
  if (!url.trim().length) {
    return sameSiteLinks;
  }

  const currentPageURL = new URL(url).hostname;
  const rootDomain = getRootDomain(currentPageURL)

  const links = await page.locator('a[href]').evaluateAll(anchors =>
    anchors.map(anchor => anchor.getAttribute("href"))
  );

  links.map((link: string) => {
    if (link.startsWith('http')) {
      let parsedLink = new URL(link).origin;
      if (isAllowedDomain(parsedLink, rootDomain) && url !== parsedLink) {
        sameSiteLinks.add(parsedLink)
      }
    }
  })

  return sameSiteLinks;
}

// queue => shift(), push(), pop(), empty()



async function main() {
  const url = process.argv[2];
  if (!url) throw new Error("Usage: npm start -- <url>");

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

  const linksToVisit: string[] = [...(await getUrlsOfThisPage(page, url))];
  const allLinksAcc:string[] = [""]
  let counter = 0;

  while (linksToVisit.length !== 0 || counter === 15) {
    const nextUrl = linksToVisit[counter];
    if (nextUrl === undefined) break;

    let newLinks = await getUrlsOfThisPage(page, nextUrl);
    linksToVisit.push(...newLinks);
    allLinksAcc.push(...newLinks);
    linksToVisit.shift()


    counter++;
  }

  console.log(...allLinksAcc)
  console.log(counter)
  await browser.close();
}

main();