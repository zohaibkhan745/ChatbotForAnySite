# Changelog

All notable changes to the Website Chatbot Generator project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-17

### Added

- Initial release of Website Chatbot Generator
- Complete backend API with Express.js
- Web scraping with Cheerio and Puppeteer
- OpenAI integration for embeddings and chat
- Pinecone vector database integration
- RAG pipeline implementation
- Streaming chat responses with SSE
- React frontend with modern UI
- TailwindCSS styling
- Real-time chat interface
- Source citations for responses
- Namespace support for multi-tenancy
- Comprehensive documentation (SRS, API, Architecture)
- Docker support
- Environment configuration
- Error handling and validation
- Rate limiting
- CORS configuration
- Health check endpoint

### Backend Features

- **Scraping Module**

  - Static website scraping with Cheerio
  - Dynamic website scraping with Puppeteer
  - Content cleaning and chunking
  - Multi-page crawling support
  - Configurable depth and page limits

- **Embedding Module**

  - OpenAI text-embedding-3-small integration
  - Batch processing for efficiency
  - Query embedding generation
  - Cosine similarity calculations

- **Vector Database**

  - Pinecone integration
  - Namespace-based organization
  - Upsert and delete operations
  - Statistics and monitoring

- **RAG Pipeline**

  - Context retrieval with similarity search
  - Prompt engineering for accurate responses
  - Streaming response generation
  - Source tracking and citation

- **API Endpoints**
  - `/api/scrape` - Async scraping
  - `/api/scrape/sync` - Sync scraping
  - `/api/embed` - Generate embeddings
  - `/api/chat` - Regular chat
  - `/api/chat/stream` - Streaming chat
  - `/api/health` - Health check

### Frontend Features

- **Home Page**

  - URL input form
  - Namespace configuration
  - Progress indicators
  - Error/success messaging

- **Chat Interface**

  - Real-time message streaming
  - Source citations
  - Markdown rendering
  - Smooth scrolling
  - Typing indicators

- **Components**

  - ChatBubble - Message display
  - InputBox - Message input
  - Loader - Loading states
  - Header - Navigation

- **Services**
  - API client with interceptors
  - Scraping API methods
  - Chat API methods
  - Embedding API methods

### Documentation

- Software Requirements Specification (SRS)
- API Documentation with examples
- Architecture Documentation with diagrams
- Backend README
- Frontend README
- Main README with quick start
- Contributing guidelines

### Security

- Environment variable configuration
- Helmet.js for HTTP headers
- CORS policy enforcement
- Input validation
- Error sanitization

---

## [Unreleased]

### Planned Features

- User authentication and accounts
- Conversation history
- Multi-language support
- Custom embedding models
- Fine-tuning capabilities
- Advanced analytics dashboard
- Export chat transcripts
- Redis caching layer
- Background job queue with Bull
- Webhook support
- API usage tracking
- Cost monitoring

### Potential Improvements

- Optimized chunking algorithms
- Better error recovery
- Automated testing
- Performance monitoring
- CI/CD pipeline
- Kubernetes deployment configs
- Database migrations
- API versioning

---

## Version History

### [1.0.0] - 2025-11-17

- Initial public release

---

## Notes

### Breaking Changes

None in this release.

### Deprecations

None in this release.

### Security Updates

None in this release.

---

For more details on any release, see the [GitHub Releases](https://github.com/yourusername/website-chatbot-generator/releases) page.
