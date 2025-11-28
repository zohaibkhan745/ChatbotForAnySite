# Installation Guide

## Website Chatbot Generator

Complete step-by-step installation guide for the Website Chatbot Generator.

---

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Prerequisites](#prerequisites)
3. [Installation Steps](#installation-steps)
4. [Configuration](#configuration)
5. [Verification](#verification)
6. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Minimum Requirements

- **OS**: Windows 10/11, macOS 10.15+, Linux (Ubuntu 20.04+)
- **CPU**: 2 cores
- **RAM**: 4 GB
- **Storage**: 2 GB free space
- **Network**: Internet connection required

### Recommended Requirements

- **CPU**: 4+ cores
- **RAM**: 8 GB+
- **Storage**: 5 GB+ free space

---

## Prerequisites

### 1. Node.js

Install Node.js v18 or higher:

**Windows:**

```powershell
# Using Chocolatey
choco install nodejs

# Or download from https://nodejs.org/
```

**macOS:**

```bash
# Using Homebrew
brew install node
```

**Linux:**

```bash
# Using apt
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Verify Installation:**

```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

### 2. OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy and save the key securely

### 3. Pinecone Account

1. Go to [Pinecone](https://www.pinecone.io/)
2. Sign up for a free account
3. Create a new project
4. Create an index:
   - **Name**: `website-chatbot`
   - **Dimensions**: `1536`
   - **Metric**: `cosine`
5. Note your API key and environment

### 4. Git (Optional)

```bash
# Windows
choco install git

# macOS
brew install git

# Linux
sudo apt-get install git
```

---

## Installation Steps

### Step 1: Clone or Download

**Option A: Clone with Git**

```bash
git clone https://github.com/yourusername/website-chatbot-generator.git
cd website-chatbot-generator
```

**Option B: Download ZIP**

1. Download from GitHub
2. Extract to desired location
3. Open terminal in that directory

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

**Expected Output:**

```
added XXX packages in XXs
```

**If you encounter errors:**

```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

### Step 3: Configure Backend

```bash
# Copy example environment file
cp .env.example .env

# Edit .env file (use your preferred editor)
notepad .env      # Windows
nano .env         # Linux/Mac
```

**Required Configuration:**

```env
# Server
PORT=5000
NODE_ENV=development

# OpenAI (REQUIRED)
OPENAI_API_KEY=sk-your-actual-key-here
OPENAI_MODEL=gpt-4-turbo-preview
OPENAI_EMBEDDING_MODEL=text-embedding-3-small

# Pinecone (REQUIRED)
PINECONE_API_KEY=your-pinecone-api-key
PINECONE_ENVIRONMENT=your-pinecone-environment
PINECONE_INDEX_NAME=website-chatbot

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Step 4: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 5: Configure Frontend (Optional)

Create `frontend/.env` if you need custom API URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Configuration

### Backend Configuration Options

Edit `backend/.env`:

```env
# Server Configuration
PORT=5000                    # Backend port
NODE_ENV=development         # Environment mode

# OpenAI Configuration
OPENAI_API_KEY=sk-...       # Your OpenAI API key
OPENAI_MODEL=gpt-4-turbo-preview
OPENAI_EMBEDDING_MODEL=text-embedding-3-small

# Pinecone Configuration
PINECONE_API_KEY=...        # Your Pinecone API key
PINECONE_ENVIRONMENT=...    # e.g., us-east1-gcp
PINECONE_INDEX_NAME=website-chatbot

# JWT Configuration (for future auth)
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Scraping Configuration
MAX_PAGES_TO_SCRAPE=50      # Max pages per scrape
REQUEST_TIMEOUT=30000        # Timeout in ms
USER_AGENT=Mozilla/5.0...   # Browser user agent
```

### Frontend Configuration

Frontend automatically uses `http://localhost:5000/api` if no `.env` is set.

To customize, create `frontend/.env`:

```env
VITE_API_BASE_URL=http://your-backend-url:5000/api
```

---

## Starting the Application

### Development Mode

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Expected Output:**

```
╔═══════════════════════════════════════════════════════╗
║   🤖 Website Chatbot Generator - Backend Server 🤖   ║
║   Server running on: http://localhost:5000           ║
╚═══════════════════════════════════════════════════════╝
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

**Expected Output:**

```
  VITE v5.0.8  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Production Mode

**Backend:**

```bash
cd backend
npm start
```

**Frontend:**

```bash
cd frontend
npm run build
# Serve the dist/ folder with nginx or similar
```

---

## Verification

### 1. Check Backend

```bash
curl http://localhost:5000/api/health
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-11-17T10:30:00.000Z"
}
```

### 2. Check Frontend

Open browser to: `http://localhost:5173`

You should see the home page with URL input form.

### 3. Test Complete Workflow

1. Enter a URL (e.g., `https://example.com`)
2. Click "Create Chatbot"
3. Wait for processing
4. Chat interface should load
5. Ask a question
6. Receive streaming response

---

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error:**

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

#### 2. OpenAI API Error

**Error:**

```
Error: Invalid API key
```

**Solution:**

- Verify API key is correct
- Check you have credits in your OpenAI account
- Ensure no extra spaces in `.env` file

#### 3. Pinecone Connection Error

**Error:**

```
Error: Failed to connect to Pinecone
```

**Solution:**

- Verify API key and environment
- Check index exists and name matches
- Ensure index dimension is 1536
- Verify network connection

#### 4. Module Not Found

**Error:**

```
Error: Cannot find module 'express'
```

**Solution:**

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 5. Frontend Can't Connect to Backend

**Error:**

```
Network Error
```

**Solution:**

- Verify backend is running
- Check CORS configuration
- Verify API URL in frontend config
- Check browser console for errors

#### 6. Scraping Fails

**Error:**

```
Failed to scrape website
```

**Solution:**

- Check website is accessible
- Try with Puppeteer mode for dynamic sites
- Verify network connection
- Check if website blocks scrapers (robots.txt)

---

## Advanced Configuration

### Using Docker

**1. Install Docker:**

- Windows: [Docker Desktop](https://www.docker.com/products/docker-desktop)
- Linux: `sudo apt-get install docker docker-compose`

**2. Create docker-compose.yml** (in project root):

```yaml
version: "3.8"

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - PINECONE_API_KEY=${PINECONE_API_KEY}
    volumes:
      - ./backend:/app

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
```

**3. Run:**

```bash
docker-compose up -d
```

### Environment-Specific Configuration

**Development:**

```env
NODE_ENV=development
DEBUG=true
LOG_LEVEL=debug
```

**Production:**

```env
NODE_ENV=production
DEBUG=false
LOG_LEVEL=error
```

---

## Next Steps

After successful installation:

1. **Read Documentation**

   - [API Documentation](../docs/API_Documentation.md)
   - [Architecture](../docs/Architecture.md)

2. **Test the System**

   - Try scraping a simple website
   - Test chat functionality
   - Review source citations

3. **Customize**

   - Adjust scraping depth
   - Modify chunk sizes
   - Customize UI styling

4. **Deploy**
   - Set up production environment
   - Configure domain and SSL
   - Set up monitoring

---

## Getting Help

- Check [Troubleshooting](#troubleshooting) section
- Review [FAQ](FAQ.md)
- Open an [issue](https://github.com/yourusername/website-chatbot-generator/issues)
- Contact support

---

## Uninstallation

To remove the application:

```bash
# Delete project directory
rm -rf website-chatbot-generator

# Optional: Remove Node.js (if not needed)
# Windows
choco uninstall nodejs

# macOS
brew uninstall node

# Linux
sudo apt-get remove nodejs
```

---

**Installation Complete!** 🎉

You're now ready to create intelligent chatbots from any website!
