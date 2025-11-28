import OpenAI from "openai";
import { config } from "../config/index.js";

/**
 * OpenAI client for embeddings and chat
 */
export class OpenAIClient {
  constructor() {
    this.client = new OpenAI({
      apiKey: config.openai.apiKey,
    });
    this.embeddingModel = config.openai.embeddingModel;
    this.chatModel = config.openai.model;
  }

  /**
   * Generate embeddings for a single text
   */
  async generateEmbedding(text) {
    try {
      const response = await this.client.embeddings.create({
        model: this.embeddingModel,
        input: text,
      });

      return response.data[0].embedding;
    } catch (error) {
      console.error("Error generating embedding:", error);
      throw error;
    }
  }

  /**
   * Generate embeddings for multiple texts in batch
   */
  async generateEmbeddings(texts, batchSize = 100) {
    const embeddings = [];

    for (let i = 0; i < texts.length; i += batchSize) {
      const batch = texts.slice(i, i + batchSize);

      try {
        const response = await this.client.embeddings.create({
          model: this.embeddingModel,
          input: batch,
        });

        embeddings.push(...response.data.map((item) => item.embedding));

        console.log(
          `Generated embeddings for batch ${Math.floor(i / batchSize) + 1}`
        );
      } catch (error) {
        console.error(`Error in batch ${i}:`, error);
        throw error;
      }

      // Small delay between batches
      if (i + batchSize < texts.length) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }

    return embeddings;
  }

  /**
   * Generate chat completion
   */
  async generateChatCompletion(messages, options = {}) {
    try {
      const response = await this.client.chat.completions.create({
        model: options.model || this.chatModel,
        messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1000,
        stream: options.stream || false,
      });

      return response;
    } catch (error) {
      console.error("Error generating chat completion:", error);
      throw error;
    }
  }

  /**
   * Generate streaming chat completion
   */
  async generateStreamingChatCompletion(messages, options = {}) {
    try {
      const stream = await this.client.chat.completions.create({
        model: options.model || this.chatModel,
        messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1000,
        stream: true,
      });

      return stream;
    } catch (error) {
      console.error("Error generating streaming chat completion:", error);
      throw error;
    }
  }
}
