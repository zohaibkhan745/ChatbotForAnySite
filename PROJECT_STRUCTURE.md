# Project Structure

## Website Chatbot Generator - Complete File Tree

```
website-chatbot-generator/
│
├── 📄 README.md                      Main project documentation
├── 📄 QUICKSTART.md                  5-minute setup guide
├── 📄 INSTALL.md                     Detailed installation guide
├── 📄 CONTRIBUTING.md                Contribution guidelines
├── 📄 CHANGELOG.md                   Version history
├── 📄 LICENSE                        MIT License
├── 📄 PROJECT_SUMMARY.md             Complete project summary
├── 📄 .gitignore                     Git ignore rules
│
├── 📁 backend/                       Node.js Backend
│   ├── 📄 package.json               Dependencies & scripts
│   ├── 📄 .env.example               Environment template
│   ├── 📄 .gitignore                 Backend git ignore
│   ├── 📄 README.md                  Backend documentation
│   │
│   ├── 📁 src/                       Source code
│   │   ├── 📄 index.js               Main server entry point
│   │   │
│   │   ├── 📁 config/                Configuration
│   │   │   └── 📄 index.js           Environment config
│   │   │
│   │   ├── 📁 scraping/              Web Scraping Module
│   │   │   ├── 📄 cheerioScraper.js  Static site scraper
│   │   │   ├── 📄 puppeteerScraper.js Dynamic site scraper
│   │   │   └── 📄 index.js           Scraping service
│   │   │
│   │   ├── 📁 embeddings/            Embedding Generation
│   │   │   ├── 📄 openaiClient.js    OpenAI API client
│   │   │   └── 📄 index.js           Embedding service
│   │   │
│   │   ├── 📁 rag/                   RAG Pipeline
│   │   │   ├── 📄 ragPipeline.js     Complete RAG implementation
│   │   │   └── 📄 index.js           RAG exports
│   │   │
│   │   ├── 📁 controllers/           API Controllers
│   │   │   ├── 📄 scrapeController.js Scraping endpoints
│   │   │   ├── 📄 embedController.js  Embedding endpoints
│   │   │   └── 📄 chatController.js   Chat endpoints
│   │   │
│   │   ├── 📁 routes/                Express Routes
│   │   │   └── 📄 index.js           API route definitions
│   │   │
│   │   └── 📁 utils/                 Utilities
│   │       ├── 📄 vectorDb.js        Pinecone client
│   │       └── 📄 middleware.js      Express middleware
│   │
│   └── 📁 tests/                     Unit Tests
│       └── (test files here)
│
├── 📁 frontend/                      React Frontend
│   ├── 📄 package.json               Dependencies & scripts
│   ├── 📄 vite.config.js             Vite configuration
│   ├── 📄 tailwind.config.js         TailwindCSS config
│   ├── 📄 postcss.config.js          PostCSS config
│   ├── 📄 index.html                 HTML template
│   ├── 📄 .gitignore                 Frontend git ignore
│   ├── 📄 README.md                  Frontend documentation
│   │
│   ├── 📁 public/                    Static Assets
│   │   └── (images, icons, etc.)
│   │
│   └── 📁 src/                       Source Code
│       ├── 📄 main.jsx               Entry point
│       ├── 📄 App.jsx                Main app component
│       ├── 📄 index.css              Global styles
│       │
│       ├── 📁 components/            Reusable Components
│       │   ├── 📄 ChatBubble.jsx     Message display
│       │   ├── 📄 InputBox.jsx       Message input
│       │   ├── 📄 Loader.jsx         Loading spinner
│       │   └── 📄 Header.jsx         Navigation header
│       │
│       ├── 📁 pages/                 Page Components
│       │   ├── 📄 HomePage.jsx       Landing page
│       │   └── 📄 ChatPage.jsx       Chat interface
│       │
│       ├── 📁 services/              API Services
│       │   └── 📄 api.js             API client & methods
│       │
│       └── 📁 hooks/                 Custom React Hooks
│           └── (custom hooks)
│
└── 📁 docs/                          Documentation
    ├── 📄 README.md                  Documentation index
    ├── 📄 SRS.md                     Software Requirements Spec
    ├── 📄 API_Documentation.md       Complete API reference
    └── 📄 Architecture.md            System architecture
```

---

## File Count Summary

### Backend

- **Total Files**: ~25
- **Source Files**: 15
- **Configuration**: 4
- **Documentation**: 2

### Frontend

- **Total Files**: ~20
- **Source Files**: 12
- **Configuration**: 5
- **Documentation**: 2

### Documentation

- **Markdown Files**: 9
- **Total Words**: ~15,000+

### Root Level

- **Project Files**: 8
- **Documentation**: 7

---

## Key Files Description

### Backend Key Files

| File                                        | Purpose                         |
| ------------------------------------------- | ------------------------------- |
| `backend/src/index.js`                      | Main server entry point         |
| `backend/src/config/index.js`               | Environment configuration       |
| `backend/src/scraping/index.js`             | Web scraping orchestration      |
| `backend/src/embeddings/openaiClient.js`    | OpenAI API integration          |
| `backend/src/rag/ragPipeline.js`            | Complete RAG implementation     |
| `backend/src/utils/vectorDb.js`             | Pinecone vector database client |
| `backend/src/controllers/chatController.js` | Chat API endpoints              |
| `backend/src/routes/index.js`               | API route definitions           |

### Frontend Key Files

| File                                     | Purpose                  |
| ---------------------------------------- | ------------------------ |
| `frontend/src/main.jsx`                  | Application entry point  |
| `frontend/src/App.jsx`                   | Main app with routing    |
| `frontend/src/pages/HomePage.jsx`        | Landing page component   |
| `frontend/src/pages/ChatPage.jsx`        | Chat interface           |
| `frontend/src/components/ChatBubble.jsx` | Message display          |
| `frontend/src/services/api.js`           | API client & methods     |
| `frontend/src/index.css`                 | Global styles (Tailwind) |

### Documentation Files

| File                        | Description                         | Pages |
| --------------------------- | ----------------------------------- | ----- |
| `docs/SRS.md`               | Complete requirements specification | ~25   |
| `docs/API_Documentation.md` | Full API reference                  | ~20   |
| `docs/Architecture.md`      | System architecture & design        | ~30   |
| `README.md`                 | Main project documentation          | ~10   |
| `QUICKSTART.md`             | 5-minute setup guide                | ~5    |
| `INSTALL.md`                | Detailed installation               | ~15   |
| `CONTRIBUTING.md`           | Contribution guidelines             | ~8    |

---

## Technology Distribution

### Backend Dependencies (package.json)

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "cheerio": "^1.0.0-rc.12",
  "puppeteer": "^21.5.2",
  "axios": "^1.6.2",
  "openai": "^4.20.1",
  "@pinecone-database/pinecone": "^1.1.2",
  "helmet": "^7.1.0",
  "morgan": "^1.10.0",
  "compression": "^1.7.4",
  "uuid": "^9.0.1"
}
```

### Frontend Dependencies (package.json)

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.1",
  "axios": "^1.6.2",
  "react-markdown": "^9.0.1"
}
```

---

## Code Statistics

### Lines of Code (Approximate)

| Component           | Files  | LOC        |
| ------------------- | ------ | ---------- |
| Backend Scraping    | 3      | 600        |
| Backend Embeddings  | 2      | 300        |
| Backend RAG         | 2      | 400        |
| Backend Controllers | 3      | 500        |
| Backend Utils       | 2      | 400        |
| Backend Config      | 2      | 100        |
| Frontend Components | 4      | 400        |
| Frontend Pages      | 2      | 500        |
| Frontend Services   | 1      | 300        |
| **Total**           | **21** | **~3,500** |

### Documentation (Words)

| Document          | Words       |
| ----------------- | ----------- |
| SRS               | ~4,500      |
| API Documentation | ~3,800      |
| Architecture      | ~5,200      |
| README            | ~2,000      |
| QUICKSTART        | ~1,200      |
| INSTALL           | ~2,500      |
| CONTRIBUTING      | ~1,500      |
| **Total**         | **~20,700** |

---

## Module Breakdown

### Backend Modules

1. **Scraping Module** (3 files)

   - Cheerio scraper for static sites
   - Puppeteer scraper for dynamic sites
   - Content cleaning and structuring

2. **Embeddings Module** (2 files)

   - OpenAI API client
   - Embedding service with batch processing

3. **RAG Module** (2 files)

   - Context retrieval
   - Response generation
   - Streaming support

4. **Controllers** (3 files)

   - Scraping endpoints
   - Embedding endpoints
   - Chat endpoints

5. **Utilities** (2 files)
   - Vector database client
   - Middleware functions

### Frontend Modules

1. **Components** (4 files)

   - ChatBubble
   - InputBox
   - Loader
   - Header

2. **Pages** (2 files)

   - HomePage
   - ChatPage

3. **Services** (1 file)
   - API client with all endpoints

---

## Quick Navigation

### For Developers

- Backend entry: `backend/src/index.js`
- Frontend entry: `frontend/src/main.jsx`
- API routes: `backend/src/routes/index.js`
- Components: `frontend/src/components/`

### For Documentation

- Getting started: `QUICKSTART.md`
- Installation: `INSTALL.md`
- API reference: `docs/API_Documentation.md`
- Architecture: `docs/Architecture.md`

### For Configuration

- Backend env: `backend/.env.example`
- Vite config: `frontend/vite.config.js`
- Tailwind: `frontend/tailwind.config.js`

---

**Last Updated**: November 17, 2025  
**Total Files**: 50+  
**Total Lines**: ~5,000+  
**Documentation**: ~20,000 words
