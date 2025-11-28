# Website Chatbot Generator - Frontend

Modern React frontend for the Website Chatbot Generator with streaming chat interface.

## Features

- 🎨 Clean and modern UI with TailwindCSS
- 💬 Real-time streaming chat interface
- 📱 Responsive design
- 🔗 Source citations for answers
- ⚡ Fast and efficient

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file (optional):

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Running the App

### Development mode:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for production:

```bash
npm run build
```

### Preview production build:

```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── ChatBubble.jsx
│   │   ├── InputBox.jsx
│   │   ├── Loader.jsx
│   │   └── Header.jsx
│   ├── pages/          # Page components
│   │   ├── HomePage.jsx
│   │   └── ChatPage.jsx
│   ├── services/       # API services
│   │   └── api.js
│   ├── hooks/          # Custom React hooks
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Usage

### 1. Create a Chatbot

- Navigate to the home page
- Enter a website URL
- (Optional) Specify a namespace
- Click "Create Chatbot"

### 2. Chat with the Bot

- After processing, you'll be redirected to the chat interface
- Type your questions in the input box
- Receive streaming responses with source citations

## Components

### ChatBubble

Displays individual chat messages with markdown support and source citations.

### InputBox

Textarea input with send button, supports Enter to send and Shift+Enter for new lines.

### Loader

Loading spinner component with optional text.

### Header

Navigation header with branding and links.

## API Integration

The frontend communicates with the backend API using axios and the Fetch API for streaming.

See `src/services/api.js` for API methods.

## Styling

The project uses TailwindCSS for styling. Custom utilities and components are defined in `src/index.css`.

## License

MIT
