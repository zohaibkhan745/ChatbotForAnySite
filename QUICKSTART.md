# Quick Start Guide 🚀

## Get Your Chatbot Running in 5 Minutes

---

## Prerequisites Checklist

- [ ] Node.js v18+ installed
- [ ] OpenAI API key
- [ ] Pinecone account with index created

**Don't have these?** See [INSTALL.md](INSTALL.md) for detailed setup.

---

## 5-Minute Setup

### 1️⃣ Clone & Install (2 minutes)

```bash
# Clone the repository
git clone https://github.com/yourusername/website-chatbot-generator.git
cd website-chatbot-generator

# Install backend
cd backend
npm install

# Install frontend
cd ../frontend
npm install
```

### 2️⃣ Configure Backend (1 minute)

```bash
cd ../backend
cp .env.example .env
```

Edit `.env` with your keys:

```env
OPENAI_API_KEY=sk-your-key-here
PINECONE_API_KEY=your-pinecone-key
PINECONE_ENVIRONMENT=your-environment
PINECONE_INDEX_NAME=website-chatbot
```

### 3️⃣ Start Servers (30 seconds)

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

### 4️⃣ Create Your First Chatbot (1 minute)

1. Open browser to `http://localhost:5173`
2. Enter a website URL (try `https://example.com`)
3. Click "Create Chatbot"
4. Wait ~1 minute for processing
5. Start chatting! 🎉

---

## Example Workflow

```bash
# Visit the app
open http://localhost:5173

# Enter this URL in the form:
https://docs.python.org

# After processing, ask questions like:
"How do I install Python?"
"What are Python data types?"
"Show me a list example"
```

---

## Testing the API

```bash
# Health check
curl http://localhost:5000/api/health

# Scrape a website
curl -X POST http://localhost:5000/api/scrape/sync \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","namespace":"test"}'

# Ask a question
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query":"What is this about?","namespace":"test"}'
```

---

## Common First-Time Issues

### Backend won't start?

```bash
# Check Node version (should be 18+)
node --version

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Frontend can't connect?

- Verify backend is running on port 5000
- Check CORS_ORIGIN in backend `.env`

### Scraping fails?

- Try a simpler website first (example.com)
- Check your internet connection
- Verify website allows scraping

---

## Project Structure (Quick Reference)

```
website-chatbot-generator/
├── backend/           # Node.js API
│   ├── src/
│   │   ├── scraping/  # Web scraping
│   │   ├── embeddings/# AI embeddings
│   │   ├── rag/       # RAG pipeline
│   │   └── controllers/# API handlers
│   └── .env           # ⚠️ Add your keys here
│
├── frontend/          # React UI
│   ├── src/
│   │   ├── pages/     # Home & Chat
│   │   └── components/# UI components
│   └── public/
│
└── docs/             # Documentation
    ├── SRS.md
    ├── API_Documentation.md
    └── Architecture.md
```

---

## Key Features to Try

1. **Scrape Multiple Pages**

   - The system automatically crawls linked pages
   - Adjust `maxDepth` to control crawling depth

2. **Stream Responses**

   - Watch responses appear word-by-word
   - Real-time feedback for better UX

3. **Source Citations**

   - Every answer includes source links
   - Click to verify information

4. **Multiple Chatbots**
   - Use different namespaces for different sites
   - Keep chatbots organized

---

## Next Steps

### Beginner

- [x] Complete quick start
- [ ] Read [README.md](README.md)
- [ ] Try different websites
- [ ] Explore the chat interface

### Intermediate

- [ ] Review [API Documentation](docs/API_Documentation.md)
- [ ] Customize scraping parameters
- [ ] Adjust chat temperature
- [ ] Modify UI styling

### Advanced

- [ ] Study [Architecture](docs/Architecture.md)
- [ ] Extend backend functionality
- [ ] Add custom features
- [ ] Deploy to production

---

## Useful Commands

```bash
# Backend
npm run dev      # Start dev server
npm start        # Start production
npm test         # Run tests

# Frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build

# Both
npm install      # Install dependencies
```

---

## Getting Help

- 📖 **Full Installation Guide**: [INSTALL.md](INSTALL.md)
- 📚 **Documentation**: [docs/](docs/)
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/website-chatbot-generator/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/website-chatbot-generator/discussions)

---

## Tips for Best Results

1. **Start Small**: Test with simple websites first
2. **Wait Patiently**: Processing takes 1-5 minutes depending on site size
3. **Be Specific**: Ask clear, focused questions
4. **Check Sources**: Verify information using provided links
5. **Use Namespaces**: Organize multiple chatbots with unique namespaces

---

## Troubleshooting One-Liners

```bash
# Backend port in use?
netstat -ano | findstr :5000  # Windows
lsof -ti:5000 | xargs kill -9 # Mac/Linux

# Clear npm cache
npm cache clean --force

# Reset everything
rm -rf node_modules package-lock.json && npm install

# Check API keys are set
grep OPENAI_API_KEY backend/.env
```

---

## What to Expect

**Processing Time:**

- Small site (1-5 pages): ~30 seconds
- Medium site (10-20 pages): 1-2 minutes
- Large site (50+ pages): 3-5 minutes

**Response Quality:**

- Depends on content quality
- Best with well-structured text
- Citations improve trust

**Costs:**

- OpenAI API charges per request
- Pinecone free tier: 100k vectors
- Typical website: 50-500 vectors

---

## Success Checklist

After setup, you should be able to:

- [x] Access frontend at localhost:5173
- [x] See backend running on port 5000
- [x] Submit a URL and see processing
- [x] Chat with the created bot
- [x] See source citations
- [x] Get streaming responses

---

**You're All Set!** 🎊

Start building amazing chatbots from any website!

Need more detail? Check out:

- [Complete Installation Guide](INSTALL.md)
- [Full Documentation](docs/)
- [API Reference](docs/API_Documentation.md)
