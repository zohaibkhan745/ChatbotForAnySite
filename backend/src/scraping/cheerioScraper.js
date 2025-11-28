import axios from "axios";
import * as cheerio from "cheerio";
import { config } from "../config/index.js";

/**
 * Scrapes website content using Cheerio (for static sites)
 */
export class CheerioScraper {
  constructor() {
    this.visitedUrls = new Set();
    this.maxPages = config.scraping.maxPages;
  }

  /**
   * Fetch and parse a single URL
   */
  async scrapeUrl(url) {
    try {
      const response = await axios.get(url, {
        timeout: config.scraping.timeout,
        headers: {
          "User-Agent": config.scraping.userAgent,
        },
      });

      const $ = cheerio.load(response.data);

      // Remove script, style, and other non-content elements
      $("script, style, nav, footer, header, iframe, noscript").remove();

      // Extract text content
      const title = $("title").text().trim() || "";
      const metaDescription =
        $('meta[name="description"]').attr("content") || "";

      // Get main content
      const bodyText = $("body")
        .text()
        .replace(/\s+/g, " ")
        .replace(/\n+/g, "\n")
        .trim();

      // Extract links for crawling
      const links = [];
      $("a[href]").each((_, element) => {
        const href = $(element).attr("href");
        if (href) {
          links.push(href);
        }
      });

      return {
        url,
        title,
        metaDescription,
        content: bodyText,
        links: this.normalizeLinks(url, links),
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
      return null;
    }
  }

  /**
   * Normalize and filter links
   */
  normalizeLinks(baseUrl, links) {
    const base = new URL(baseUrl);
    const normalized = [];

    for (const link of links) {
      try {
        const absolute = new URL(link, baseUrl);

        // Only include links from the same domain
        if (absolute.hostname === base.hostname) {
          // Remove hash and query params
          absolute.hash = "";
          const cleanUrl = absolute.toString();

          if (!this.visitedUrls.has(cleanUrl)) {
            normalized.push(cleanUrl);
          }
        }
      } catch (error) {
        // Invalid URL, skip
      }
    }

    return [...new Set(normalized)]; // Remove duplicates
  }

  /**
   * Crawl website starting from a URL
   */
  async crawlWebsite(startUrl, maxDepth = 2) {
    const results = [];
    const queue = [{ url: startUrl, depth: 0 }];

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

        // Add new links to queue if not at max depth
        if (depth < maxDepth) {
          for (const link of result.links.slice(0, 10)) {
            // Limit links per page
            queue.push({ url: link, depth: depth + 1 });
          }
        }
      }

      // Small delay to be respectful
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    return results;
  }

  /**
   * Reset scraper state
   */
  reset() {
    this.visitedUrls.clear();
  }
}
