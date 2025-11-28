import { ScrapingService } from "../scraping/index.js";
import { EmbeddingService } from "../embeddings/index.js";
import { VectorDatabase } from "../utils/vectorDb.js";

const scrapingService = new ScrapingService();
const embeddingService = new EmbeddingService();
const vectorDb = new VectorDatabase();

/**
 * Scrape website and store in vector database
 */
export const scrapeWebsite = async (req, res) => {
  try {
    const {
      url,
      usePuppeteer = false,
      maxDepth = 2,
      namespace = "default",
    } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: "URL is required",
      });
    }

    // Validate URL
    try {
      new URL(url);
    } catch (error) {
      return res.status(400).json({
        success: false,
        error: "Invalid URL format",
      });
    }

    // Send initial response
    res.status(202).json({
      success: true,
      message: "Scraping started. This may take a few minutes...",
      jobId: Date.now().toString(),
    });

    // Process asynchronously (in production, use a job queue like Bull)
    (async () => {
      try {
        // Step 1: Scrape website
        console.log("Step 1: Scraping website...");
        const scrapedData = await scrapingService.scrapeWebsite(url, {
          usePuppeteer,
          maxDepth,
          clean: true,
        });

        if (!scrapedData || scrapedData.length === 0) {
          console.error("No data scraped from website");
          return;
        }

        // Step 2: Generate embeddings
        console.log("Step 2: Generating embeddings...");
        const embeddedData =
          await embeddingService.generateEmbeddingsForContent(scrapedData);

        // Step 3: Initialize vector database
        console.log("Step 3: Storing in vector database...");
        await vectorDb.initialize();

        // Step 4: Store in vector database
        await vectorDb.upsertVectors(embeddedData, namespace);

        console.log("Scraping completed successfully!");
      } catch (error) {
        console.error("Error in background scraping:", error);
      }
    })();
  } catch (error) {
    console.error("Error in scrapeWebsite:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Scrape website synchronously (wait for completion)
 */
export const scrapeWebsiteSync = async (req, res) => {
  try {
    const {
      url,
      usePuppeteer = false,
      maxDepth = 2,
      namespace = "default",
    } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: "URL is required",
      });
    }

    // Validate URL
    try {
      new URL(url);
    } catch (error) {
      return res.status(400).json({
        success: false,
        error: "Invalid URL format",
      });
    }

    // Step 1: Scrape website
    console.log("Step 1: Scraping website...");
    const scrapedData = await scrapingService.scrapeWebsite(url, {
      usePuppeteer,
      maxDepth,
      clean: true,
    });

    if (!scrapedData || scrapedData.length === 0) {
      return res.status(404).json({
        success: false,
        error: "No content could be scraped from the website",
      });
    }

    // Step 2: Generate embeddings
    console.log("Step 2: Generating embeddings...");
    const embeddedData = await embeddingService.generateEmbeddingsForContent(
      scrapedData
    );

    // Step 3: Initialize vector database
    console.log("Step 3: Storing in vector database...");
    await vectorDb.initialize();

    // Step 4: Store in vector database
    const result = await vectorDb.upsertVectors(embeddedData, namespace);

    res.status(200).json({
      success: true,
      message: "Website scraped and stored successfully",
      data: {
        pagesScraped: scrapedData.length,
        chunksCreated: embeddedData.length,
        namespace,
        ...result,
      },
    });
  } catch (error) {
    console.error("Error in scrapeWebsiteSync:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get scraping status
 */
export const getScrapingStatus = async (req, res) => {
  try {
    const { jobId } = req.params;

    // In production, implement proper job tracking
    res.status(200).json({
      success: true,
      jobId,
      status: "processing",
      message: "Job tracking not yet implemented",
    });
  } catch (error) {
    console.error("Error in getScrapingStatus:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
