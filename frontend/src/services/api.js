import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

/**
 * Scraping API
 */
export const scrapingAPI = {
  async scrapeWebsite(url, options = {}) {
    const response = await apiClient.post("/scrape/sync", {
      url,
      ...options,
    });
    return response.data;
  },

  async scrapeWebsiteAsync(url, options = {}) {
    const response = await apiClient.post("/scrape", {
      url,
      ...options,
    });
    return response.data;
  },

  async getScrapingStatus(jobId) {
    const response = await apiClient.get(`/scrape/status/${jobId}`);
    return response.data;
  },
};

/**
 * Embedding API
 */
export const embeddingAPI = {
  async generateEmbeddings(content, namespace = "default") {
    const response = await apiClient.post("/embed", {
      content,
      namespace,
    });
    return response.data;
  },

  async getVectorStats() {
    const response = await apiClient.get("/embed/stats");
    return response.data;
  },

  async deleteNamespace(namespace) {
    const response = await apiClient.delete("/embed/namespace", {
      data: { namespace },
    });
    return response.data;
  },
};

/**
 * Chat API
 */
export const chatAPI = {
  async sendMessage(query, options = {}) {
    const response = await apiClient.post("/chat", {
      query,
      ...options,
    });
    return response.data;
  },

  async streamMessage(query, options = {}, onChunk) {
    const response = await fetch(`${API_BASE_URL}/chat/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        ...options,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let sources = [];
    let confidence = 0;

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          try {
            const data = JSON.parse(line.slice(6));

            if (data.type === "sources") {
              sources = data.sources;
              confidence = data.confidence;
            } else if (data.type === "content") {
              onChunk(data.content, { sources, confidence });
            } else if (data.type === "done") {
              return { sources, confidence };
            } else if (data.type === "error") {
              throw new Error(data.error);
            }
          } catch (e) {
            console.error("Error parsing SSE data:", e);
          }
        }
      }
    }

    return { sources, confidence };
  },

  async getContext(query, options = {}) {
    const response = await apiClient.post("/chat/context", {
      query,
      ...options,
    });
    return response.data;
  },
};

/**
 * Health check
 */
export const healthAPI = {
  async checkHealth() {
    const response = await apiClient.get("/health");
    return response.data;
  },
};

export default apiClient;
