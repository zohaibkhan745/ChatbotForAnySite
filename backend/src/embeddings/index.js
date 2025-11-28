import { OpenAIClient } from "./openaiClient.js";

/**
 * Embedding service for generating and managing embeddings
 */
export class EmbeddingService {
  constructor() {
    this.openaiClient = new OpenAIClient();
  }

  /**
   * Generate embeddings for scraped content
   */
  async generateEmbeddingsForContent(contentChunks) {
    try {
      console.log(`Generating embeddings for ${contentChunks.length} chunks`);

      const texts = contentChunks.map((chunk) => chunk.content);
      const embeddings = await this.openaiClient.generateEmbeddings(texts);

      // Combine content with embeddings
      const embeddedData = contentChunks.map((chunk, index) => ({
        ...chunk,
        embedding: embeddings[index],
      }));

      console.log(`Successfully generated ${embeddings.length} embeddings`);

      return embeddedData;
    } catch (error) {
      console.error("Error in generateEmbeddingsForContent:", error);
      throw error;
    }
  }

  /**
   * Generate embedding for a query
   */
  async generateQueryEmbedding(query) {
    try {
      return await this.openaiClient.generateEmbedding(query);
    } catch (error) {
      console.error("Error generating query embedding:", error);
      throw error;
    }
  }

  /**
   * Calculate cosine similarity between two vectors
   */
  cosineSimilarity(vectorA, vectorB) {
    if (vectorA.length !== vectorB.length) {
      throw new Error("Vectors must have the same length");
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
      dotProduct += vectorA[i] * vectorB[i];
      magnitudeA += vectorA[i] * vectorA[i];
      magnitudeB += vectorB[i] * vectorB[i];
    }

    magnitudeA = Math.sqrt(magnitudeA);
    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) {
      return 0;
    }

    return dotProduct / (magnitudeA * magnitudeB);
  }

  /**
   * Find most similar embeddings using cosine similarity
   */
  findSimilarEmbeddings(queryEmbedding, embeddings, topK = 5) {
    const similarities = embeddings.map((item, index) => ({
      index,
      similarity: this.cosineSimilarity(queryEmbedding, item.embedding),
      ...item,
    }));

    // Sort by similarity (highest first)
    similarities.sort((a, b) => b.similarity - a.similarity);

    return similarities.slice(0, topK);
  }
}
