import { Pinecone } from "@pinecone-database/pinecone";
import { config } from "../config/index.js";
import { v4 as uuidv4 } from "uuid";

/**
 * Pinecone vector database client
 */
export class VectorDatabase {
  constructor() {
    this.client = null;
    this.index = null;
    this.indexName = config.pinecone.indexName;
  }

  /**
   * Initialize Pinecone client
   */
  async initialize() {
    if (!this.client) {
      this.client = new Pinecone({
        apiKey: config.pinecone.apiKey,
      });

      this.index = this.client.index(this.indexName);
      console.log(`Connected to Pinecone index: ${this.indexName}`);
    }
  }

  /**
   * Create index if it doesn't exist
   */
  async createIndex(dimension = 1536) {
    try {
      await this.initialize();

      const indexes = await this.client.listIndexes();
      const indexExists = indexes.indexes?.some(
        (idx) => idx.name === this.indexName
      );

      if (!indexExists) {
        console.log(`Creating index: ${this.indexName}`);

        await this.client.createIndex({
          name: this.indexName,
          dimension: dimension,
          metric: "cosine",
          spec: {
            serverless: {
              cloud: "aws",
              region: "us-east-1",
            },
          },
        });

        console.log("Index created successfully");

        // Wait for index to be ready
        await new Promise((resolve) => setTimeout(resolve, 5000));
      } else {
        console.log("Index already exists");
      }
    } catch (error) {
      console.error("Error creating index:", error);
      throw error;
    }
  }

  /**
   * Upsert vectors to Pinecone
   */
  async upsertVectors(vectors, namespace = "default") {
    try {
      await this.initialize();

      const formattedVectors = vectors.map((vector) => ({
        id: vector.id || uuidv4(),
        values: vector.embedding,
        metadata: {
          content: vector.content,
          url: vector.url,
          title: vector.title,
          chunkIndex: vector.chunkIndex,
          totalChunks: vector.totalChunks,
          ...vector.metadata,
        },
      }));

      // Upsert in batches
      const batchSize = 100;
      for (let i = 0; i < formattedVectors.length; i += batchSize) {
        const batch = formattedVectors.slice(i, i + batchSize);

        await this.index.namespace(namespace).upsert(batch);

        console.log(
          `Upserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(
            formattedVectors.length / batchSize
          )}`
        );
      }

      console.log(`Successfully upserted ${formattedVectors.length} vectors`);

      return {
        success: true,
        count: formattedVectors.length,
      };
    } catch (error) {
      console.error("Error upserting vectors:", error);
      throw error;
    }
  }

  /**
   * Query vectors from Pinecone
   */
  async queryVectors(queryVector, options = {}) {
    try {
      await this.initialize();

      const {
        topK = 5,
        namespace = "default",
        filter = {},
        includeMetadata = true,
      } = options;

      const response = await this.index.namespace(namespace).query({
        vector: queryVector,
        topK,
        filter,
        includeMetadata,
      });

      return response.matches || [];
    } catch (error) {
      console.error("Error querying vectors:", error);
      throw error;
    }
  }

  /**
   * Delete vectors by IDs
   */
  async deleteVectors(ids, namespace = "default") {
    try {
      await this.initialize();

      await this.index.namespace(namespace).deleteMany(ids);

      console.log(`Deleted ${ids.length} vectors`);

      return {
        success: true,
        count: ids.length,
      };
    } catch (error) {
      console.error("Error deleting vectors:", error);
      throw error;
    }
  }

  /**
   * Delete all vectors in a namespace
   */
  async deleteNamespace(namespace = "default") {
    try {
      await this.initialize();

      await this.index.namespace(namespace).deleteAll();

      console.log(`Deleted all vectors in namespace: ${namespace}`);

      return {
        success: true,
      };
    } catch (error) {
      console.error("Error deleting namespace:", error);
      throw error;
    }
  }

  /**
   * Get index stats
   */
  async getStats() {
    try {
      await this.initialize();

      const stats = await this.index.describeIndexStats();

      return stats;
    } catch (error) {
      console.error("Error getting index stats:", error);
      throw error;
    }
  }

  /**
   * Fetch vectors by IDs
   */
  async fetchVectors(ids, namespace = "default") {
    try {
      await this.initialize();

      const response = await this.index.namespace(namespace).fetch(ids);

      return response.records || {};
    } catch (error) {
      console.error("Error fetching vectors:", error);
      throw error;
    }
  }
}
