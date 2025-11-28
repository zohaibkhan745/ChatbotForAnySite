import puppeteer from "puppeteer";
import { config } from "../config/index.js";

/**
 * Scrapes dynamic websites using Puppeteer (for JavaScript-heavy sites)
 */
export class PuppeteerScraper {
  constructor() {
    this.browser = null;
    this.visitedUrls = new Set();
    this.maxPages = config.scraping.maxPages;
  }

  /**
   * Initialize browser
   */
  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: "new",
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });
    }
  }

  /**
   * Scrape a single URL
   */
  async scrapeUrl(url) {
    await this.initialize();

    const page = await this.browser.newPage();

    try {
      await page.setUserAgent(config.scraping.userAgent);

      await page.goto(url, {
        waitUntil: "networkidle2",
        timeout: config.scraping.timeout,
      });

      // Wait for content to load
      await page.waitForTimeout(2000);

      const data = await page.evaluate(() => {
        // Remove unwanted elements
        const elementsToRemove = document.querySelectorAll(
          "script, style, nav, footer, header, iframe, noscript"
        );
        elementsToRemove.forEach((el) => el.remove());

        const title = document.title || "";
        const metaDescription =
          document.querySelector('meta[name="description"]')?.content || "";
        const bodyText = document.body.innerText
          .replace(/\s+/g, " ")
          .replace(/\n+/g, "\n")
          .trim();

        // Extract links
        const links = Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.href)
          .filter((href) => href && !href.startsWith("javascript:"));

        return {
          title,
          metaDescription,
          content: bodyText,
          links,
        };
      });

      await page.close();

      return {
        url,
        ...data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
      await page.close();
      return null;
    }
  }

  /**
   * Crawl website starting from a URL
   */
  async crawlWebsite(startUrl, maxDepth = 2) {
    await this.initialize();

    const results = [];
    const queue = [{ url: startUrl, depth: 0 }];
    const baseUrl = new URL(startUrl);

    while (queue.length > 0 && this.visitedUrls.size < this.maxPages) {
      const { url, depth } = queue.shift();

      if (this.visitedUrls.has(url) || depth > maxDepth) {
        continue;
      }

      this.visitedUrls.add(url);
      console.log(`Scraping: ${url} (depth: ${depth})`);

      const result = await this.scrapeUrl(url);

      if (result) {
        results.push(result);

        // Add same-domain links to queue
        if (depth < maxDepth) {
          const filteredLinks = result.links
            .filter((link) => {
              try {
                const linkUrl = new URL(link);
                return linkUrl.hostname === baseUrl.hostname;
              } catch {
                return false;
              }
            })
            .slice(0, 10);

          for (const link of filteredLinks) {
            if (!this.visitedUrls.has(link)) {
              queue.push({ url: link, depth: depth + 1 });
            }
          }
        }
      }

      // Small delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    return results;
  }

  /**
   * Close browser
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  /**
   * Reset scraper state
   */
  reset() {
    this.visitedUrls.clear();
  }
}
