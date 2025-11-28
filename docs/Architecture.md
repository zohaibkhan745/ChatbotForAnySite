# Architecture Documentation

## Website Chatbot Generator

---

**Version:** 1.0  
**Date:** November 17, 2025  
**Project:** Website Chatbot Generator

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Architecture Patterns](#2-architecture-patterns)
3. [High-Level Architecture](#3-high-level-architecture)
4. [Component Architecture](#4-component-architecture)
5. [Data Architecture](#5-data-architecture)
6. [RAG Pipeline Architecture](#6-rag-pipeline-architecture)
7. [Technology Stack](#7-technology-stack)
8. [Deployment Architecture](#8-deployment-architecture)
9. [Security Architecture](#9-security-architecture)
10. [Scalability Considerations](#10-scalability-considerations)

---

## 1. System Overview

### 1.1 Purpose

The Website Chatbot Generator is a full-stack application that converts website content into intelligent, queryable chatbots using Retrieval-Augmented Generation (RAG) technology.

### 1.2 Key Capabilities

- **Web Scraping**: Extract content from static and dynamic websites
- **Content Processing**: Clean, chunk, and embed textual content
- **Vector Storage**: Store embeddings in a specialized vector database
- **Semantic Search**: Find relevant information using similarity search
- **AI Generation**: Generate contextually accurate responses using LLMs
- **Streaming Interface**: Real-time response streaming to users

### 1.3 Design Goals

- **Modularity**: Loosely coupled components for easy maintenance
- **Scalability**: Support for multiple concurrent users and chatbots
- **Performance**: Fast response times and efficient processing
- **Reliability**: Graceful error handling and recovery
- **Maintainability**: Clean code with comprehensive documentation

---

## 2. Architecture Patterns

### 2.1 Overall Pattern

**Three-Tier Architecture**

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (React Frontend - User Interface)      │
└───────────────┬─────────────────────────┘
                │ REST API / SSE
┌───────────────▼─────────────────────────┐
│         Application Layer               │
│  (Node.js Backend - Business Logic)     │
└───────────────┬─────────────────────────┘
                │
┌───────────────▼─────────────────────────┐
│          Data Layer                     │
│  (Pinecone Vector DB, OpenAI API)       │
└─────────────────────────────────────────┘
```

### 2.2 Backend Patterns

**1. Layered Architecture**

- Controllers (HTTP handling)
- Services (Business logic)
- Utilities (Reusable functions)
- Configuration (Environment settings)

**2. Module Pattern**

- Self-contained modules for scraping, embeddings, RAG
- Clear interfaces between modules
- Dependency injection where appropriate

**3. Pipeline Pattern**

- RAG pipeline chains multiple operations
- Each stage transforms data for the next

---

## 3. High-Level Architecture

### 3.1 System Context Diagram

```
                    ┌─────────────┐
                    │    User     │
                    └──────┬──────┘
                           │
                           │ HTTPS
                           │
         ┌─────────────────▼──────────────────┐
         │                                     │
         │    Website Chatbot Generator       │
         │                                     │
         │  ┌──────────┐      ┌────────────┐  │
         │  │ Frontend │◄────►│  Backend   │  │
         │  │  React   │      │  Node.js   │  │
         │  └──────────┘      └─────┬──────┘  │
         │                          │          │
         └──────────────────────────┼──────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
    ┌─────────▼────────┐  ┌────────▼────────┐  ┌────────▼──────────┐
    │   OpenAI API     │  │  Pinecone DB    │  │  Target Website   │
    │  (Embeddings +   │  │ (Vector Store)  │  │  (Content Source) │
    │   Chat Comp.)    │  │                 │  │                   │
    └──────────────────┘  └─────────────────┘  └───────────────────┘
```

### 3.2 Data Flow Overview

**Phase 1: Content Ingestion**

```
Website → Scraper → Content Cleaner → Chunker → Embedding Generator → Vector DB
```

**Phase 2: Query Processing**

```
User Query → Query Embedding → Vector Search → Context Builder → LLM → Response Stream → User
```

---

## 4. Component Architecture

### 4.1 Frontend Components

```
┌────────────────────────────────────────────────────┐
│                   React Frontend                   │
├────────────────────────────────────────────────────┤
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │              App Component                    │ │
│  │         (Routing & Layout)                    │ │
│  └────┬─────────────────────────────────┬────────┘ │
│       │                                 │          │
│  ┌────▼─────────┐              ┌───────▼────────┐ │
│  │  Home Page   │              │   Chat Page    │ │
│  │              │              │                │ │
│  │ - URL Input  │              │ - Message List │ │
│  │ - Submit     │              │ - Input Box    │ │
│  └──────────────┘              │ - Sources      │ │
│                                └────────────────┘ │
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │           Reusable Components                 │ │
│  │                                               │ │
│  │  ChatBubble │ InputBox │ Loader │ Header     │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │              API Services                     │ │
│  │                                               │ │
│  │  scrapingAPI │ chatAPI │ embeddingAPI        │ │
│  └──────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

### 4.2 Backend Components

```
┌────────────────────────────────────────────────────┐
│                  Node.js Backend                   │
├────────────────────────────────────────────────────┤
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │          Express Application                  │ │
│  │    (Middleware, Routes, Error Handling)       │ │
│  └────┬─────────────────────────────────┬────────┘ │
│       │                                 │          │
│  ┌────▼─────────────┐         ┌────────▼────────┐ │
│  │   Controllers     │         │     Routes      │ │
│  │                   │         │                 │ │
│  │ - scrapeCtrl     │◄────────┤ /scrape         │ │
│  │ - embedCtrl      │         │ /embed          │ │
│  │ - chatCtrl       │         │ /chat           │ │
│  └────┬─────────────┘         └─────────────────┘ │
│       │                                            │
│  ┌────▼──────────────────────────────────────┐   │
│  │            Service Layer                   │   │
│  │                                            │   │
│  │  ┌──────────────┐  ┌───────────────────┐  │   │
│  │  │   Scraping   │  │   Embeddings      │  │   │
│  │  │              │  │                   │  │   │
│  │  │ - Cheerio    │  │ - OpenAI Client   │  │   │
│  │  │ - Puppeteer  │  │ - Batch Process   │  │   │
│  │  │ - Cleaner    │  │ - Similarity      │  │   │
│  │  └──────────────┘  └───────────────────┘  │   │
│  │                                            │   │
│  │  ┌─────────────────────────────────────┐  │   │
│  │  │         RAG Pipeline                │  │   │
│  │  │                                     │  │   │
│  │  │ - Context Retrieval                │  │   │
│  │  │ - Prompt Engineering               │  │   │
│  │  │ - Response Generation              │  │   │
│  │  │ - Streaming Handler                │  │   │
│  │  └─────────────────────────────────────┘  │   │
│  └────────────────────────────────────────────┘   │
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │            Utility Layer                      │ │
│  │                                               │ │
│  │  VectorDB │ Middleware │ Validators │ Logger │ │
│  └──────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

### 4.3 Module Interactions

```
┌──────────────┐
│ HTTP Request │
└──────┬───────┘
       │
       ▼
┌──────────────┐      ┌─────────────────┐
│  Controller  ├─────►│  Validation     │
└──────┬───────┘      └─────────────────┘
       │
       ▼
┌──────────────┐      ┌─────────────────┐
│   Service    ├─────►│  Business Logic │
└──────┬───────┘      └─────────────────┘
       │
       ▼
┌──────────────┐      ┌─────────────────┐
│   Utility    ├─────►│  External APIs  │
└──────┬───────┘      └─────────────────┘
       │
       ▼
┌──────────────┐
│ HTTP Response│
└──────────────┘
```

---

## 5. Data Architecture

### 5.1 Data Flow

**Ingestion Pipeline:**

```
1. Raw HTML
   ↓
2. Cleaned Text
   ↓
3. Text Chunks (1000 chars)
   ↓
4. Embeddings (1536-dimensional vectors)
   ↓
5. Pinecone Storage (with metadata)
```

**Query Pipeline:**

```
1. User Query (text)
   ↓
2. Query Embedding (1536-dim vector)
   ↓
3. Vector Similarity Search
   ↓
4. Top-K Results (with metadata)
   ↓
5. Context Construction
   ↓
6. LLM Prompt
   ↓
7. Generated Response
```

### 5.2 Data Models

**Vector Record Structure:**

```javascript
{
  id: "example.com_page1_chunk_0",
  values: [0.123, -0.456, ...], // 1536 dimensions
  metadata: {
    content: "Actual text content...",
    url: "https://example.com/page1",
    title: "Page Title",
    chunkIndex: 0,
    totalChunks: 5,
    timestamp: "2025-11-17T10:30:00.000Z"
  }
}
```

### 5.3 Database Schema

**Pinecone Index Configuration:**

- **Dimension**: 1536 (OpenAI embedding size)
- **Metric**: Cosine similarity
- **Namespace**: Logical separation per chatbot
- **Metadata**: Stored with each vector for filtering

---

## 6. RAG Pipeline Architecture

### 6.1 RAG Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    RAG Pipeline                         │
└─────────────────────────────────────────────────────────┘

User Query: "What are the pricing plans?"
    │
    ▼
┌─────────────────────┐
│ 1. Query Embedding  │  Convert query to vector
│    (OpenAI API)     │  [0.234, -0.567, ...]
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ 2. Vector Search    │  Find similar content
│    (Pinecone)       │  Top 5 matches (score > 0.7)
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ 3. Context Builder  │  Construct context from results
│                     │
│  [Source 1]         │
│  URL: .../pricing   │
│  Content: "Plans... │
│                     │
│  [Source 2]         │
│  URL: .../features  │
│  Content: "Includes │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ 4. Prompt Engineer  │  Build prompt with context
│                     │  System: "Answer based on..."
│                     │  Context: [Retrieved content]
│                     │  User: "What are pricing..."
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ 5. LLM Generation   │  Generate response
│    (GPT-4 Turbo)    │  Stream tokens
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ 6. Response Stream  │  Send to user with sources
│    (SSE)            │
│  "We offer three... │
│  [Source citations] │
└─────────────────────┘
```

### 6.2 RAG Components

**1. Retriever**

- Converts queries to embeddings
- Performs similarity search
- Filters by threshold
- Returns top-K results

**2. Context Manager**

- Formats retrieved chunks
- Adds source attribution
- Manages context window size
- Preserves metadata

**3. Generator**

- Constructs system prompt
- Enforces response guidelines
- Streams token generation
- Handles errors gracefully

---

## 7. Technology Stack

### 7.1 Frontend Stack

```
┌─────────────────────────────────────┐
│         Frontend Stack              │
├─────────────────────────────────────┤
│ Framework:       React 18           │
│ Build Tool:      Vite               │
│ Styling:         TailwindCSS        │
│ Routing:         React Router v6    │
│ HTTP Client:     Axios              │
│ Markdown:        React Markdown     │
│ State:           React Hooks        │
└─────────────────────────────────────┘
```

### 7.2 Backend Stack

```
┌─────────────────────────────────────┐
│         Backend Stack               │
├─────────────────────────────────────┤
│ Runtime:         Node.js 18+        │
│ Framework:       Express.js         │
│ Scraping:        Cheerio, Puppeteer │
│ AI/ML:           OpenAI SDK         │
│ Vector DB:       Pinecone SDK       │
│ Utilities:       Axios, UUID        │
│ Security:        Helmet, CORS       │
│ Compression:     Compression        │
└─────────────────────────────────────┘
```

### 7.3 Infrastructure

```
┌─────────────────────────────────────┐
│       Infrastructure                │
├─────────────────────────────────────┤
│ Hosting:         AWS/Azure/GCP      │
│ Vector DB:       Pinecone Cloud     │
│ LLM Provider:    OpenAI API         │
│ CDN:             CloudFlare         │
│ Monitoring:      Logging services   │
└─────────────────────────────────────┘
```

---

## 8. Deployment Architecture

### 8.1 Production Deployment

```
                    ┌──────────────┐
                    │   Internet   │
                    └───────┬──────┘
                            │
                    ┌───────▼──────┐
                    │  Load Balancer│
                    │   (Nginx)     │
                    └───────┬──────┘
                            │
              ┌─────────────┴─────────────┐
              │                           │
      ┌───────▼────────┐         ┌───────▼────────┐
      │  Frontend      │         │  Backend       │
      │  (Static)      │         │  (Node.js)     │
      │                │         │                │
      │  - React App   │         │  - Express     │
      │  - TailwindCSS │         │  - Controllers │
      │  - Assets      │         │  - Services    │
      └────────────────┘         └───────┬────────┘
                                         │
                        ┌────────────────┼────────────────┐
                        │                │                │
                ┌───────▼──────┐  ┌──────▼──────┐  ┌─────▼─────┐
                │  OpenAI API  │  │  Pinecone   │  │  Websites │
                │              │  │   Vector    │  │  (Scrape) │
                │ - Embeddings │  │   Database  │  │           │
                │ - Chat       │  │             │  │           │
                └──────────────┘  └─────────────┘  └───────────┘
```

### 8.2 Container Architecture (Docker)

```yaml
# docker-compose.yml structure

services:
  frontend:
    - Build: Vite production build
    - Serve: Nginx
    - Port: 80

  backend:
    - Runtime: Node.js
    - Framework: Express
    - Port: 5000
    - Environment: Production
    - Env vars: From secrets

  nginx:
    - Reverse proxy
    - SSL termination
    - Static file serving
```

### 8.3 Environment Configuration

**Development:**

- Frontend: `localhost:5173`
- Backend: `localhost:5000`
- Hot reload enabled
- Debug logging

**Production:**

- HTTPS enforced
- Compressed responses
- CDN for static assets
- Error logging to service
- Rate limiting enabled

---

## 9. Security Architecture

### 9.1 Security Layers

```
┌─────────────────────────────────────────┐
│          Security Layers                │
├─────────────────────────────────────────┤
│                                         │
│  Layer 1: Network Security              │
│  - HTTPS/TLS encryption                 │
│  - CORS policy enforcement              │
│  - Rate limiting                        │
│                                         │
│  Layer 2: Application Security          │
│  - Input validation                     │
│  - Output sanitization                  │
│  - SQL injection prevention             │
│  - XSS protection                       │
│                                         │
│  Layer 3: Authentication & Authorization│
│  - JWT tokens (planned)                 │
│  - API key management                   │
│  - User sessions                        │
│                                         │
│  Layer 4: Data Security                 │
│  - Environment variables for secrets    │
│  - Encrypted storage                    │
│  - Secure API communication             │
│                                         │
└─────────────────────────────────────────┘
```

### 9.2 API Security

**Key Management:**

- API keys stored in environment variables
- Never committed to version control
- Rotated regularly
- Access logging

**Request Security:**

- Helmet.js for HTTP headers
- CORS whitelist
- Request size limits (10MB)
- Rate limiting per endpoint

---

## 10. Scalability Considerations

### 10.1 Horizontal Scaling

```
┌────────────────────────────────────────┐
│      Load Balancer (Round Robin)       │
└───────────┬────────────────────────────┘
            │
    ┌───────┼───────┬───────┐
    │       │       │       │
┌───▼───┐ ┌─▼──┐ ┌──▼─┐ ┌──▼──┐
│Node 1 │ │N 2 │ │N 3 │ │N 4  │
│       │ │    │ │    │ │     │
│Express│ │Exp │ │Exp │ │Exp  │
└───┬───┘ └─┬──┘ └──┬─┘ └──┬──┘
    │       │       │       │
    └───────┼───────┴───────┘
            │
    ┌───────▼────────┐
    │  Shared Cache  │
    │   (Redis)      │
    └────────────────┘
```

### 10.2 Performance Optimizations

**Backend:**

- Batch processing for embeddings
- Connection pooling
- Caching frequently accessed data
- Async processing for scraping
- Streaming responses

**Frontend:**

- Code splitting
- Lazy loading
- Image optimization
- CDN for static assets
- Service worker caching

**Database:**

- Namespace-based partitioning
- Index optimization
- Query result caching
- Batch operations

### 10.3 Monitoring & Observability

```
┌─────────────────────────────────────┐
│       Monitoring Stack              │
├─────────────────────────────────────┤
│                                     │
│ Metrics:                            │
│ - Request latency                   │
│ - Error rates                       │
│ - API usage                         │
│ - Vector DB performance             │
│                                     │
│ Logging:                            │
│ - Application logs                  │
│ - Error tracking                    │
│ - Audit logs                        │
│                                     │
│ Alerts:                             │
│ - High error rate                   │
│ - Slow responses                    │
│ - API quota limits                  │
│                                     │
└─────────────────────────────────────┘
```

---

## Appendix A: Sequence Diagrams

### A.1 Scraping Workflow

```
User     Frontend    Backend     Scraper    OpenAI    Pinecone
 │          │          │           │          │         │
 │──URL────►│          │           │          │         │
 │          │──POST───►│           │          │         │
 │          │          │──scrape──►│          │         │
 │          │          │           │──HTML────┤         │
 │          │          │◄─content──│          │         │
 │          │          │                      │         │
 │          │          │──────embed──────────►│         │
 │          │          │◄────vectors──────────│         │
 │          │          │                      │         │
 │          │          │──────store──────────────────►│
 │          │          │◄────confirmation─────────────│
 │          │◄─success─│                      │         │
 │◄─redirect│          │                      │         │
```

### A.2 Chat Query Workflow

```
User    Frontend    Backend    Pinecone    OpenAI
 │         │          │           │          │
 │──query─►│          │           │          │
 │         │──POST───►│           │          │
 │         │          │──embed───────────────►│
 │         │          │◄─vector──────────────│
 │         │          │──search──►│          │
 │         │          │◄─results──│          │
 │         │          │                      │
 │         │          │──generate────────────►│
 │         │          │◄─stream──────────────│
 │         │◄─stream──│           │          │
 │◄─display│          │           │          │
```

---

## Appendix B: Future Enhancements

1. **Multi-language Support**

   - Support for non-English websites
   - Translation capabilities

2. **Advanced Features**

   - Conversation history
   - User accounts and preferences
   - Custom embedding models
   - Fine-tuned responses

3. **Performance**

   - Redis caching layer
   - Background job queue (Bull)
   - Optimized chunking algorithms

4. **Monitoring**
   - Real-time dashboards
   - Performance analytics
   - Cost tracking

---

**Document End**
