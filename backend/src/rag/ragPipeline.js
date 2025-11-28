import { EmbeddingService } from "../embeddings/index.js";
import { VectorDatabase } from "../utils/vectorDb.js";
import { OpenAIClient } from "../embeddings/openaiClient.js";

/**
 * RAG (Retrieval-Augmented Generation) Pipeline
 */
export class RAGPipeline {
  constructor() {
    this.embeddingService = new EmbeddingService();
    this.vectorDb = new VectorDatabase();
    this.openaiClient = new OpenAIClient();
  }

  /**
   * Initialize RAG pipeline
   */
  async initialize() {
    await this.vectorDb.initialize();
  }

  /**
   * Retrieve relevant context for a query
   */
  async retrieveContext(query, options = {}) {
    try {
      const {
        topK = 5,
        namespace = "default",
        similarityThreshold = 0.7,
      } = options;

      // Generate query embedding
      console.log("Generating query embedding...");
      const queryEmbedding = await this.embeddingService.generateQueryEmbedding(
        query
      );

      // Search vector database
      console.log("Searching vector database...");
      const results = await this.vectorDb.queryVectors(queryEmbedding, {
        topK,
        namespace,
        includeMetadata: true,
      });

      // Filter by similarity threshold
      const relevantResults = results.filter(
        (result) => result.score >= similarityThreshold
      );

      console.log(`Found ${relevantResults.length} relevant results`);

      return relevantResults;
    } catch (error) {
      console.error("Error retrieving context:", error);
      throw error;
    }
  }

  /**
   * Build context from retrieved results
   */
  buildContext(results) {
    if (!results || results.length === 0) {
      return "";
    }

    let context = "Here is the relevant information from the website:\n\n";

    results.forEach((result, index) => {
      const metadata = result.metadata || {};
      context += `[Source ${index + 1}]\n`;
      context += `URL: ${metadata.url || "N/A"}\n`;
      context += `Title: ${metadata.title || "N/A"}\n`;
      context += `Content: ${metadata.content || ""}\n`;
      context += `Relevance Score: ${(result.score * 100).toFixed(2)}%\n\n`;
    });

    return context;
  }

  /**
   * Generate system prompt for RAG
   */
  generateSystemPrompt(context) {
    return `You are a helpful assistant that answers questions based on the provided website content.

IMPORTANT INSTRUCTIONS:
1. Only use information from the provided context to answer questions
2. If the context doesn't contain relevant information, say "I don't have enough information to answer that question based on the website content."
3. Always cite your sources by mentioning the source number (e.g., "According to Source 1...")
4. Be concise and accurate
5. If multiple sources provide similar information, mention all of them

CONTEXT:
${context}

Remember: Base your answers ONLY on the information provided in the context above.`;
  }

  /**
   * Generate answer using RAG
   */
  async generateAnswer(query, options = {}) {
    try {
      const {
        topK = 5,
        namespace = "default",
        similarityThreshold = 0.7,
        temperature = 0.7,
        maxTokens = 1000,
      } = options;

      // Retrieve relevant context
      const results = await this.retrieveContext(query, {
        topK,
        namespace,
        similarityThreshold,
      });

      if (results.length === 0) {
        return {
          answer:
            "I don't have enough information to answer that question based on the website content. The website might not contain relevant information about your query.",
          sources: [],
          confidence: 0,
        };
      }

      // Build context
      const context = this.buildContext(results);
      const systemPrompt = this.generateSystemPrompt(context);

      // Generate answer
      const messages = [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: query,
        },
      ];

      const response = await this.openaiClient.generateChatCompletion(
        messages,
        {
          temperature,
          maxTokens,
        }
      );

      return {
        answer: response.choices[0].message.content,
        sources: results.map((r) => ({
          url: r.metadata?.url,
          title: r.metadata?.title,
          score: r.score,
        })),
        confidence: results[0]?.score || 0,
      };
    } catch (error) {
      console.error("Error generating answer:", error);
      throw error;
    }
  }

  /**
   * Generate streaming answer using RAG
   */
  async generateStreamingAnswer(query, options = {}) {
    try {
      const {
        topK = 5,
        namespace = "default",
        similarityThreshold = 0.7,
        temperature = 0.7,
        maxTokens = 1000,
      } = options;

      // Retrieve relevant context
      const results = await this.retrieveContext(query, {
        topK,
        namespace,
        similarityThreshold,
      });

      if (results.length === 0) {
        return {
          stream: null,
          sources: [],
          error: "No relevant information found in the website content.",
        };
      }

      // Build context
      const context = this.buildContext(results);
      const systemPrompt = this.generateSystemPrompt(context);

      // Generate streaming answer
      const messages = [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: query,
        },
      ];

      const stream = await this.openaiClient.generateStreamingChatCompletion(
        messages,
        {
          temperature,
          maxTokens,
        }
      );

      return {
        stream,
        sources: results.map((r) => ({
          url: r.metadata?.url,
          title: r.metadata?.title,
          score: r.score,
        })),
        confidence: results[0]?.score || 0,
      };
    } catch (error) {
      console.error("Error generating streaming answer:", error);
      throw error;
    }
  }

  /**
   * Add conversation history to context
   */
  addConversationHistory(messages, context) {
    const systemPrompt = this.generateSystemPrompt(context);

    return [
      {
        role: "system",
        content: systemPrompt,
      },
      ...messages,
    ];
  }
}
