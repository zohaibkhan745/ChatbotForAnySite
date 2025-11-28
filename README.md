# Website Chatbot Generator 🤖

A full-stack application that transforms any website into an intelligent chatbot using RAG (Retrieval-Augmented Generation) technology. Simply paste a URL, and the system automatically scrapes, processes, and creates a conversational AI assistant powered by OpenAI and Pinecone.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🌟 Features

- **🕷️ Smart Web Scraping**: Automatically crawl and extract content from websites using Cheerio and Puppeteer
- **🧠 AI-Powered Embeddings**: Convert content to vector embeddings using OpenAI's latest models
- **🗄️ Vector Database**: Store and query embeddings efficiently with Pinecone
- **💬 RAG Pipeline**: Retrieval-Augmented Generation for accurate, context-aware responses
- **⚡ Real-time Streaming**: Stream AI responses in real-time using Server-Sent Events
- **📚 Source Citations**: Every answer includes references to source material
- **🎨 Modern UI**: Clean, responsive interface built with React and TailwindCSS
- **🔧 Multi-Tenancy**: Support multiple chatbots through namespaces

## 🏗️ Architecture

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   React     │────►│   Express    │────►│   OpenAI     │
│  Frontend   │     │   Backend    │     │   API        │
└─────────────┘     └──────┬───────┘     └──────────────┘
                           │
                    ┌──────▼───────┐
                    │  Pinecone    │
                    │  Vector DB   │
                    └──────────────┘
```

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **OpenAI API Key** ([Get it here](https://platform.openai.com/api-keys))
- **Pinecone Account** ([Sign up here](https://www.pinecone.io/))

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/website-chatbot-generator.git
cd website-chatbot-generator
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your API keys
# Required:
# - OPENAI_API_KEY
# - PINECONE_API_KEY
# - PINECONE_ENVIRONMENT
# - PINECONE_INDEX_NAME
```

**Environment Configuration:**

Edit `backend/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# OpenAI
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4-turbo-preview
OPENAI_EMBEDDING_MODEL=text-embedding-3-small

# Pinecone
PINECONE_API_KEY=your-pinecone-key
PINECONE_ENVIRONMENT=your-environment
PINECONE_INDEX_NAME=website-chatbot

# CORS
CORS_ORIGIN=http://localhost:5173
```

**Start Backend:**

```bash
npm run dev
```

Server will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will start on `http://localhost:5173`

## 📖 Usage

### Creating a Chatbot

1. **Navigate** to `http://localhost:5173`
2. **Enter** the website URL you want to convert into a chatbot
3. **Specify** an optional namespace (for organizing multiple chatbots)
4. **Click** "Create Chatbot"
5. **Wait** for the system to scrape and process the website (1-5 minutes)
6. **Chat** with your new AI assistant!

### Example Workflow

```bash
# 1. Scrape a website
curl -X POST http://localhost:5000/api/scrape/sync \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://docs.python.org",
    "namespace": "python-docs"
  }'

# 2. Ask a question
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "How do I install Python?",
    "namespace": "python-docs"
  }'
```

## 📁 Project Structure

```
website-chatbot-generator/
├── backend/                    # Node.js backend
│   ├── src/
│   │   ├── scraping/          # Web scraping modules
│   │   ├── embeddings/        # Embedding generation
│   │   ├── rag/               # RAG pipeline
│   │   ├── routes/            # API routes
│   │   ├── controllers/       # Request handlers
│   │   ├── utils/             # Utilities
│   │   ├── config/            # Configuration
│   │   └── index.js           # Entry point
│   ├── tests/                 # Unit tests
│   ├── package.json
│   └── README.md
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── hooks/             # Custom hooks
│   │   ├── App.jsx            # Main app
│   │   └── main.jsx           # Entry point
│   ├── public/                # Static assets
│   ├── package.json
│   └── README.md
│
├── docs/                       # Documentation
│   ├── SRS.md                 # Software Requirements
│   ├── API_Documentation.md   # API Reference
│   ├── Architecture.md        # System Architecture
│   └── README.md              # Documentation index
│
└── README.md                   # This file
```

## 🔌 API Endpoints

### Scraping

- `POST /api/scrape` - Start async scraping job
- `POST /api/scrape/sync` - Scrape synchronously
- `GET /api/scrape/status/:jobId` - Get job status

### Embeddings

- `POST /api/embed` - Generate embeddings
- `POST /api/embed/query` - Generate query embedding
- `GET /api/embed/stats` - Get vector database stats
- `DELETE /api/embed/namespace` - Delete namespace

### Chat

- `POST /api/chat` - Send chat message
- `POST /api/chat/stream` - Stream chat response
- `POST /api/chat/context` - Get relevant context

### Health

- `GET /api/health` - Health check

## 🛠️ Technology Stack

### Backend

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Scraping**: Cheerio, Puppeteer
- **AI/ML**: OpenAI SDK
- **Vector DB**: Pinecone
- **Security**: Helmet, CORS

### Frontend

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **HTTP**: Axios
- **Markdown**: React Markdown

### Infrastructure

- **Vector Database**: Pinecone Cloud
- **LLM Provider**: OpenAI API
- **Hosting**: AWS/Azure/GCP

## 📚 Documentation

Comprehensive documentation is available in the `docs/` directory:

- **[Software Requirements Specification (SRS)](docs/SRS.md)** - Complete system requirements
- **[API Documentation](docs/API_Documentation.md)** - Detailed API reference
- **[Architecture Documentation](docs/Architecture.md)** - System architecture and design
- **[Backend README](backend/README.md)** - Backend setup and usage
- **[Frontend README](frontend/README.md)** - Frontend setup and usage

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests (if implemented)
cd frontend
npm test
```

## 🚢 Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Manual Deployment

**Backend:**

```bash
cd backend
npm install --production
npm start
```

**Frontend:**

```bash
cd frontend
npm install
npm run build
# Serve the dist/ folder with nginx or similar
```

### Environment Variables for Production

Ensure all sensitive values are set securely:

- Use secret management services (AWS Secrets Manager, etc.)
- Never commit `.env` files
- Rotate API keys regularly

## 🔒 Security

- API keys stored in environment variables
- HTTPS enforced in production
- CORS policies configured
- Input validation and sanitization
- Rate limiting enabled
- Helmet.js for HTTP headers

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for GPT and embedding models
- [Pinecone](https://www.pinecone.io/) for vector database
- [React](https://reactjs.org/) team for the amazing framework
- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS

## 📞 Support

If you encounter any issues or have questions:

- Open an [issue](https://github.com/yourusername/website-chatbot-generator/issues)
- Check the [documentation](docs/)
- Contact: your-email@example.com

## 🗺️ Roadmap

- [ ] User authentication and accounts
- [ ] Conversation history
- [ ] Multi-language support
- [ ] Custom embedding models
- [ ] Fine-tuning capabilities
- [ ] Advanced analytics dashboard
- [ ] Export chat transcripts
- [ ] API rate limiting per user

## ⭐ Star History

If you find this project useful, please consider giving it a star!

---

**Made with ❤️ by the Development Team**
