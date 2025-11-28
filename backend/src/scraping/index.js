import { CheerioScraper } from "./cheerioScraper.js";
import { PuppeteerScraper } from "./puppeteerScraper.js";

/**
 * Clean and structure scraped content
 */
export class ContentCleaner {
  /**
   * Clean text content
   */
  static cleanText(text) {
    if (!text) return "";

    return (
      text
        // Remove excessive whitespace
        .replace(/\s+/g, " ")
        // Remove multiple newlines
        .replace(/\n+/g, "\n")
        // Remove special characters
        .replace(/[^\x20-\x7E\n]/g, "")
        .trim()
    );
  }

  /**
   * Split content into chunks for embedding
   */
  static chunkContent(text, maxChunkSize = 1000, overlap = 200) {
    const chunks = [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

    let currentChunk = "";

    for (const sentence of sentences) {
      if ((currentChunk + sentence).length > maxChunkSize && currentChunk) {
        chunks.push(currentChunk.trim());

        // Add overlap
        const words = currentChunk.split(" ");
        const overlapWords = words.slice(-Math.floor(overlap / 5));
        currentChunk = overlapWords.join(" ") + " ";
      }

      currentChunk += sentence;
    }

    if (currentChunk.trim()) {
      chunks.push(currentChunk.trim());
    }

    return chunks;
  }

  /**
   * Process scraped results
   */
  static processScrapedData(scrapedData) {
    const processed = [];

    for (const page of scrapedData) {
      const cleanedContent = this.cleanText(page.content);

      if (cleanedContent.length < 50) {
        continue; // Skip pages with too little content
      }

      const chunks = this.chunkContent(cleanedContent);

      for (let i = 0; i < chunks.length; i++) {
        processed.push({
          id: `${page.url}_chunk_${i}`,
          url: page.url,
          title: page.title,
          chunkIndex: i,
          totalChunks: chunks.length,
          content: chunks[i],
          metadata: {
            title: page.title,
            url: page.url,
            metaDescription: page.metaDescription,
            timestamp: page.timestamp,
          },
        });
      }
    }

    return processed;
  }
}

/**
 * Main scraping service
 */
export class ScrapingService {
  constructor() {
    this.cheerioScraper = new CheerioScraper();
    this.puppeteerScraper = new PuppeteerScraper();
  }

  /**
   * Scrape website with automatic scraper selection
   */
  async scrapeWebsite(url, options = {}) {
    const { usePuppeteer = false, maxDepth = 2, clean = true } = options;

    try {
      console.log(`Starting to scrape: ${url}`);

      let scrapedData;

      if (usePuppeteer) {
        scrapedData = await this.puppeteerScraper.crawlWebsite(url, maxDepth);
        await this.puppeteerScraper.close();
      } else {
        scrapedData = await this.cheerioScraper.crawlWebsite(url, maxDepth);
      }

      console.log(`Scraped ${scrapedData.length} pages`);

      if (clean) {
        const processedData = ContentCleaner.processScrapedData(scrapedData);
        console.log(`Processed into ${processedData.length} chunks`);
        return processedData;
      }

      return scrapedData;
    } catch (error) {
      console.error("Scraping error:", error);
      throw error;
    } finally {
      this.cheerioScraper.reset();
      this.puppeteerScraper.reset();
    }
  }
}
