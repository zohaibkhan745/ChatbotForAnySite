# Website Chatbot Generator - Backend

Backend service for the Website Chatbot Generator with RAG (Retrieval-Augmented Generation) pipeline.

## Features

- 🕷️ Website scraping with Cheerio and Puppeteer
- 🧠 Embedding generation using OpenAI
- 🗄️ Vector storage with Pinecone
- 🤖 RAG-powered chatbot responses
- 📡 Streaming API support
- 🔒 Secure API with Helmet and CORS

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key
- Pinecone API key and index

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4-turbo-preview
OPENAI_EMBEDDING_MODEL=text-embedding-3-small

# Pinecone Configuration
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment
PINECONE_INDEX_NAME=website-chatbot

# JWT Configuration
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

## Running the Server

### Development mode:

```bash
npm run dev
```

### Production mode:

```bash
npm start
```

## API Endpoints

### Health Check

```
GET /api/health
```

### Scraping

```
POST /api/scrape
POST /api/scrape/sync
GET /api/scrape/status/:jobId
```

### Embeddings

```
POST /api/embed
POST /api/embed/query
GET /api/embed/stats
DELETE /api/embed/namespace
```

### Chat

```
POST /api/chat
POST /api/chat/stream
POST /api/chat/context
```

## Project Structure

```
backend/
├── src/
│   ├── scraping/         # Web scraping modules
│   ├── embeddings/       # Embedding generation
│   ├── rag/             # RAG pipeline
│   ├── routes/          # API routes
│   ├── controllers/     # Request handlers
│   ├── utils/           # Utilities
│   ├── config/          # Configuration
│   └── index.js         # Entry point
├── tests/               # Unit tests
├── package.json
└── README.md
```

## Usage Example

### 1. Scrape and embed a website:

```bash
curl -X POST http://localhost:5000/api/scrape/sync \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com",
    "maxDepth": 2,
    "namespace": "example-site"
  }'
```

### 2. Chat with the website content:

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is this website about?",
    "namespace": "example-site"
  }'
```

### 3. Stream chat responses:

```bash
curl -X POST http://localhost:5000/api/chat/stream \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Tell me more about the features",
    "namespace": "example-site"
  }'
```

## Testing

```bash
npm test
```

## License

MIT
