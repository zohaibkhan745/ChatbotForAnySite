# API Documentation

## Website Chatbot Generator API

---

**Version:** 1.0  
**Base URL:** `http://localhost:5000/api`  
**Protocol:** REST  
**Date:** November 17, 2025

---

## Table of Contents

1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Error Handling](#error-handling)
4. [Rate Limiting](#rate-limiting)
5. [API Endpoints](#api-endpoints)
   - [Health Check](#health-check)
   - [Scraping](#scraping-endpoints)
   - [Embeddings](#embedding-endpoints)
   - [Chat](#chat-endpoints)
6. [Data Models](#data-models)
7. [Examples](#examples)

---

## Overview

The Website Chatbot Generator API provides endpoints for:

- Scraping and processing website content
- Generating and managing embeddings
- Chatting with AI-powered chatbots using RAG

### Base URL

```
http://localhost:5000/api
```

### Content Type

All requests and responses use JSON format:

```
Content-Type: application/json
```

---

## Authentication

Currently, the API does not require authentication for local development. In production, implement JWT-based authentication:

```http
Authorization: Bearer <token>
```

---

## Error Handling

### Error Response Format

All errors return a consistent format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

### HTTP Status Codes

| Code | Description                 |
| ---- | --------------------------- |
| 200  | Success                     |
| 201  | Created                     |
| 202  | Accepted (async operation)  |
| 400  | Bad Request (invalid input) |
| 401  | Unauthorized                |
| 404  | Not Found                   |
| 429  | Too Many Requests           |
| 500  | Internal Server Error       |

---

## Rate Limiting

- Default: 100 requests per 15 minutes per IP
- Scraping endpoints: 10 requests per hour
- Chat endpoints: 60 requests per minute

Rate limit headers:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1701234567
```

---

## API Endpoints

### Health Check

#### GET /health

Check if the server is running.

**Request:**

```http
GET /api/health
```

**Response:**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-11-17T10:30:00.000Z"
}
```

---

### Scraping Endpoints

#### POST /scrape (Async)

Start an asynchronous website scraping job.

**Request:**

```http
POST /api/scrape
Content-Type: application/json

{
  "url": "https://example.com",
  "usePuppeteer": false,
  "maxDepth": 2,
  "namespace": "example-site"
}
```

**Parameters:**

| Field        | Type    | Required | Default   | Description                     |
| ------------ | ------- | -------- | --------- | ------------------------------- |
| url          | string  | Yes      | -         | Website URL to scrape           |
| usePuppeteer | boolean | No       | false     | Use Puppeteer for dynamic sites |
| maxDepth     | number  | No       | 2         | Maximum crawl depth             |
| namespace    | string  | No       | "default" | Vector DB namespace             |

**Response (202 Accepted):**

```json
{
  "success": true,
  "message": "Scraping started. This may take a few minutes...",
  "jobId": "1701234567890"
}
```

**Errors:**

- 400: Invalid URL format
- 500: Scraping failed

---

#### POST /scrape/sync

Scrape website synchronously (wait for completion).

**Request:**

```http
POST /api/scrape/sync
Content-Type: application/json

{
  "url": "https://example.com",
  "usePuppeteer": false,
  "maxDepth": 2,
  "namespace": "example-site"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Website scraped and stored successfully",
  "data": {
    "pagesScraped": 15,
    "chunksCreated": 67,
    "namespace": "example-site",
    "count": 67
  }
}
```

**Errors:**

- 400: Invalid URL
- 404: No content scraped
- 500: Processing error

**Example cURL:**

```bash
curl -X POST http://localhost:5000/api/scrape/sync \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com",
    "maxDepth": 2,
    "namespace": "example"
  }'
```

---

#### GET /scrape/status/:jobId

Get the status of an async scraping job.

**Request:**

```http
GET /api/scrape/status/1701234567890
```

**Response:**

```json
{
  "success": true,
  "jobId": "1701234567890",
  "status": "processing",
  "message": "Job tracking not yet implemented"
}
```

---

### Embedding Endpoints

#### POST /embed

Generate embeddings for provided content.

**Request:**

```http
POST /api/embed
Content-Type: application/json

{
  "content": [
    {
      "id": "doc1",
      "content": "This is the first document.",
      "url": "https://example.com/page1",
      "title": "Page 1"
    },
    {
      "id": "doc2",
      "content": "This is the second document.",
      "url": "https://example.com/page2",
      "title": "Page 2"
    }
  ],
  "namespace": "custom-namespace"
}
```

**Parameters:**

| Field     | Type   | Required | Description              |
| --------- | ------ | -------- | ------------------------ |
| content   | array  | Yes      | Array of content objects |
| namespace | string | No       | Vector DB namespace      |

**Response:**

```json
{
  "success": true,
  "message": "Embeddings generated and stored successfully",
  "data": {
    "count": 2,
    "namespace": "custom-namespace"
  }
}
```

---

#### POST /embed/query

Generate embedding for a single query.

**Request:**

```http
POST /api/embed/query
Content-Type: application/json

{
  "query": "What is this website about?"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "query": "What is this website about?",
    "embedding": [0.123, -0.456, 0.789, ...],
    "dimension": 1536
  }
}
```

---

#### GET /embed/stats

Get vector database statistics.

**Request:**

```http
GET /api/embed/stats
```

**Response:**

```json
{
  "success": true,
  "data": {
    "namespaces": {
      "default": {
        "vectorCount": 67
      },
      "example-site": {
        "vectorCount": 123
      }
    },
    "dimension": 1536,
    "indexFullness": 0.02
  }
}
```

---

#### DELETE /embed/namespace

Delete all vectors in a namespace.

**Request:**

```http
DELETE /api/embed/namespace
Content-Type: application/json

{
  "namespace": "example-site"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Namespace 'example-site' deleted successfully",
  "data": {
    "success": true
  }
}
```

---

### Chat Endpoints

#### POST /chat

Send a chat message and get a response.

**Request:**

```http
POST /api/chat
Content-Type: application/json

{
  "query": "What features does this product offer?",
  "namespace": "example-site",
  "topK": 5,
  "similarityThreshold": 0.7,
  "temperature": 0.7,
  "maxTokens": 1000
}
```

**Parameters:**

| Field               | Type   | Required | Default   | Description                    |
| ------------------- | ------ | -------- | --------- | ------------------------------ |
| query               | string | Yes      | -         | User's question                |
| namespace           | string | No       | "default" | Vector DB namespace            |
| topK                | number | No       | 5         | Number of results to retrieve  |
| similarityThreshold | number | No       | 0.7       | Minimum similarity score (0-1) |
| temperature         | number | No       | 0.7       | LLM temperature (0-2)          |
| maxTokens           | number | No       | 1000      | Maximum response tokens        |

**Response:**

```json
{
  "success": true,
  "data": {
    "answer": "According to the website, this product offers the following features:\n\n1. Feature A - Description from Source 1\n2. Feature B - Description from Source 2\n3. Feature C - Description from Source 1",
    "sources": [
      {
        "url": "https://example.com/features",
        "title": "Product Features",
        "score": 0.89
      },
      {
        "url": "https://example.com/pricing",
        "title": "Pricing Plans",
        "score": 0.82
      }
    ],
    "confidence": 0.89
  }
}
```

---

#### POST /chat/stream

Send a chat message and stream the response.

**Request:**

```http
POST /api/chat/stream
Content-Type: application/json

{
  "query": "Explain the pricing model",
  "namespace": "example-site",
  "topK": 5
}
```

**Response (Server-Sent Events):**

The response is streamed using Server-Sent Events (SSE):

```
data: {"type":"sources","sources":[{"url":"https://example.com/pricing","title":"Pricing","score":0.91}],"confidence":0.91}

data: {"type":"content","content":"The"}

data: {"type":"content","content":" pricing"}

data: {"type":"content","content":" model"}

data: {"type":"content","content":" is"}

...

data: {"type":"done","finish_reason":"stop"}
```

**Event Types:**

| Type    | Description                       |
| ------- | --------------------------------- |
| sources | Source citations for the response |
| content | Chunk of response text            |
| done    | Stream completed                  |
| error   | Error occurred                    |

**Example JavaScript Client:**

```javascript
const response = await fetch("/api/chat/stream", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query: "What is this about?", namespace: "default" }),
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  const chunk = decoder.decode(value);
  const lines = chunk.split("\n");

  for (const line of lines) {
    if (line.startsWith("data: ")) {
      const data = JSON.parse(line.slice(6));

      if (data.type === "content") {
        console.log(data.content);
      } else if (data.type === "sources") {
        console.log("Sources:", data.sources);
      }
    }
  }
}
```

---

#### POST /chat/context

Retrieve relevant context for a query without generating a response.

**Request:**

```http
POST /api/chat/context
Content-Type: application/json

{
  "query": "pricing information",
  "namespace": "example-site",
  "topK": 3
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "query": "pricing information",
    "results": [
      {
        "content": "Our pricing starts at $9.99/month for the basic plan...",
        "url": "https://example.com/pricing",
        "title": "Pricing Plans",
        "score": 0.91
      },
      {
        "content": "Enterprise customers can contact us for custom pricing...",
        "url": "https://example.com/enterprise",
        "title": "Enterprise Solutions",
        "score": 0.85
      }
    ],
    "count": 2
  }
}
```

---

## Data Models

### ScrapedContent

```typescript
{
  url: string;
  title: string;
  content: string;
  metaDescription?: string;
  timestamp: string;
  links?: string[];
}
```

### ContentChunk

```typescript
{
  id: string;
  url: string;
  title: string;
  chunkIndex: number;
  totalChunks: number;
  content: string;
  metadata: {
    title: string;
    url: string;
    metaDescription?: string;
    timestamp: string;
  }
}
```

### EmbeddedChunk

```typescript
{
  id: string;
  url: string;
  title: string;
  chunkIndex: number;
  totalChunks: number;
  content: string;
  embedding: number[]; // 1536 dimensions
  metadata: {
    title: string;
    url: string;
    metaDescription?: string;
    timestamp: string;
  }
}
```

### ChatMessage

```typescript
{
  query: string;
  answer: string;
  sources: {
    url: string;
    title: string;
    score: number;
  }
  [];
  confidence: number;
}
```

---

## Examples

### Complete Workflow Example

**Step 1: Scrape a Website**

```bash
curl -X POST http://localhost:5000/api/scrape/sync \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://docs.python.org",
    "namespace": "python-docs",
    "maxDepth": 2
  }'
```

**Step 2: Check Vector Stats**

```bash
curl http://localhost:5000/api/embed/stats
```

**Step 3: Ask a Question**

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "How do I install Python?",
    "namespace": "python-docs"
  }'
```

### Error Handling Example

```javascript
try {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "test question" }),
  });

  const data = await response.json();

  if (!data.success) {
    console.error("API Error:", data.error);
  } else {
    console.log("Answer:", data.data.answer);
  }
} catch (error) {
  console.error("Network Error:", error);
}
```

---

## Postman Collection

Import this JSON to test the API in Postman:

```json
{
  "info": {
    "name": "Website Chatbot API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/health"
      }
    },
    {
      "name": "Scrape Website",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/scrape/sync",
        "body": {
          "mode": "raw",
          "raw": "{\n  \"url\": \"https://example.com\",\n  \"namespace\": \"example\"\n}"
        }
      }
    },
    {
      "name": "Chat",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/chat",
        "body": {
          "mode": "raw",
          "raw": "{\n  \"query\": \"What is this about?\",\n  \"namespace\": \"example\"\n}"
        }
      }
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api"
    }
  ]
}
```

---

**Document End**
