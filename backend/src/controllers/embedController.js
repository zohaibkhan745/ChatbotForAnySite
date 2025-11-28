import { EmbeddingService } from "../embeddings/index.js";
import { VectorDatabase } from "../utils/vectorDb.js";

const embeddingService = new EmbeddingService();
const vectorDb = new VectorDatabase();

/**
 * Generate embeddings for provided content
 */
export const generateEmbeddings = async (req, res) => {
  try {
    const { content, namespace = "default" } = req.body;

    if (!content || !Array.isArray(content) || content.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Content array is required",
      });
    }

    // Generate embeddings
    console.log(`Generating embeddings for ${content.length} items...`);
    const embeddedData = await embeddingService.generateEmbeddingsForContent(
      content
    );

    // Initialize and store in vector database
    await vectorDb.initialize();
    const result = await vectorDb.upsertVectors(embeddedData, namespace);

    res.status(200).json({
      success: true,
      message: "Embeddings generated and stored successfully",
      data: {
        count: embeddedData.length,
        namespace,
        ...result,
      },
    });
  } catch (error) {
    console.error("Error in generateEmbeddings:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Generate embedding for a single query
 */
export const generateQueryEmbedding = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: "Query is required",
      });
    }

    const embedding = await embeddingService.generateQueryEmbedding(query);

    res.status(200).json({
      success: true,
      data: {
        query,
        embedding,
        dimension: embedding.length,
      },
    });
  } catch (error) {
    console.error("Error in generateQueryEmbedding:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get vector database stats
 */
export const getVectorStats = async (req, res) => {
  try {
    await vectorDb.initialize();
    const stats = await vectorDb.getStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Error in getVectorStats:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Delete vectors by namespace
 */
export const deleteNamespace = async (req, res) => {
  try {
    const { namespace = "default" } = req.body;

    await vectorDb.initialize();
    const result = await vectorDb.deleteNamespace(namespace);

    res.status(200).json({
      success: true,
      message: `Namespace '${namespace}' deleted successfully`,
      data: result,
    });
  } catch (error) {
    console.error("Error in deleteNamespace:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
