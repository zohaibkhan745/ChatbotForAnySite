import { RAGPipeline } from "../rag/index.js";

const ragPipeline = new RAGPipeline();

/**
 * Chat endpoint with RAG
 */
export const chat = async (req, res) => {
  try {
    const {
      query,
      namespace = "default",
      topK = 5,
      similarityThreshold = 0.7,
      temperature = 0.7,
      maxTokens = 1000,
    } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: "Query is required",
      });
    }

    // Initialize RAG pipeline
    await ragPipeline.initialize();

    // Generate answer
    const result = await ragPipeline.generateAnswer(query, {
      namespace,
      topK,
      similarityThreshold,
      temperature,
      maxTokens,
    });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error in chat:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Streaming chat endpoint with RAG
 */
export const chatStream = async (req, res) => {
  try {
    const {
      query,
      namespace = "default",
      topK = 5,
      similarityThreshold = 0.7,
      temperature = 0.7,
      maxTokens = 1000,
    } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: "Query is required",
      });
    }

    // Initialize RAG pipeline
    await ragPipeline.initialize();

    // Set headers for SSE
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Generate streaming answer
    const result = await ragPipeline.generateStreamingAnswer(query, {
      namespace,
      topK,
      similarityThreshold,
      temperature,
      maxTokens,
    });

    if (!result.stream) {
      res.write(
        `data: ${JSON.stringify({
          type: "error",
          error: result.error || "No stream available",
        })}\n\n`
      );
      res.end();
      return;
    }

    // Send sources first
    res.write(
      `data: ${JSON.stringify({
        type: "sources",
        sources: result.sources,
        confidence: result.confidence,
      })}\n\n`
    );

    // Stream the response
    try {
      for await (const chunk of result.stream) {
        const content = chunk.choices[0]?.delta?.content || "";

        if (content) {
          res.write(
            `data: ${JSON.stringify({
              type: "content",
              content,
            })}\n\n`
          );
        }

        // Check if stream is finished
        if (chunk.choices[0]?.finish_reason) {
          res.write(
            `data: ${JSON.stringify({
              type: "done",
              finish_reason: chunk.choices[0].finish_reason,
            })}\n\n`
          );
          break;
        }
      }
    } catch (streamError) {
      console.error("Error during streaming:", streamError);
      res.write(
        `data: ${JSON.stringify({
          type: "error",
          error: "Streaming error occurred",
        })}\n\n`
      );
    }

    res.end();
  } catch (error) {
    console.error("Error in chatStream:", error);

    // Try to send error if headers not sent
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    } else {
      res.write(
        `data: ${JSON.stringify({
          type: "error",
          error: error.message,
        })}\n\n`
      );
      res.end();
    }
  }
};

/**
 * Get conversation context
 */
export const getContext = async (req, res) => {
  try {
    const { query, namespace = "default", topK = 5 } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: "Query is required",
      });
    }

    // Initialize RAG pipeline
    await ragPipeline.initialize();

    // Retrieve context
    const results = await ragPipeline.retrieveContext(query, {
      namespace,
      topK,
    });

    res.status(200).json({
      success: true,
      data: {
        query,
        results: results.map((r) => ({
          content: r.metadata?.content,
          url: r.metadata?.url,
          title: r.metadata?.title,
          score: r.score,
        })),
        count: results.length,
      },
    });
  } catch (error) {
    console.error("Error in getContext:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
