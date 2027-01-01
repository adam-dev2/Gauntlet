import { chromium } from "playwright";
import type { Page } from "playwright";
import { Command } from "commander";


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

const testURL = async (url:string,tier:number = 1,headless:boolean = false) => {

  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  page.on("pageerror", e => console.log("JS error:", e.message));
  page.on("response", r => {
    if (r.status() >= 400) console.log(r.status(), r.url());
  });

  const queue: string[] = [url];
  const visited = new Set<string>();
  const allLinksAcc: string[] = [];

  const MAX_PAGES = 15;

  let counter = 0;

  while (queue.length > 0 && counter < MAX_PAGES) {
    const nextUrl = queue.shift()!;

    if (visited.has(nextUrl)) continue;

    visited.add(nextUrl);

    const nextPage = await browser.newPage();

    try {
      console.log(`\n[${counter + 1}] Visiting: ${nextUrl}`);
      await nextPage.goto(nextUrl); await nextPage.waitForLoadState("domcontentloaded");

      const newLinks = await getUrlsOfThisPage(nextPage, nextUrl);

      for (const link of newLinks) {
        if (!visited.has(link)) {
          queue.push(link);
        }
      }

      allLinksAcc.push(...newLinks);

      console.log("Discovered:", newLinks);
      console.log("Queue size:", queue.length);

      counter++;

    } catch (error) {
      console.error(`Failed to visit ${nextUrl}:`, error);
    } finally {
      await nextPage.close();
    }
  }


  console.log("\n========== CRAWL COMPLETE ==========");
  console.log("Pages visited:", counter);
  console.log("Unique pages:", visited.size);
  console.log("All discovered links:", [...new Set(allLinksAcc)]);

  await browser.close();
}

async function main() {
  const program = new Command();

  program
    .name("Gaunlet")
    .description("My first CLI tool")
    .version("1.0.0");

  program
    .command("test")
    .description("Test a website ")
    .argument("<url>", "Website URL")
    .option("-t, --tier <number>", "Testing Tier", "1")
    .option("--headless", "Run browser in headless mode")
    .action(async (url, options) => {
      console.log("URL:", url);
      console.log("Tier:", options.tier);
      console.log("Headless:", options.headless);

      await testURL(url,options.tier,options.headless);
    });

  program.parse();
}

main();
