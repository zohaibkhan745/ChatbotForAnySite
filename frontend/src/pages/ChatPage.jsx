import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { chatAPI } from "../services/api";
import ChatBubble from "../components/ChatBubble";
import InputBox from "../components/InputBox";
import Loader from "../components/Loader";

const ChatPage = () => {
  const [searchParams] = useSearchParams();
  const namespace = searchParams.get("namespace") || "default";

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hello! I'm your website assistant. I can answer questions about the website content. What would you like to know?`,
      isUser: false,
      sources: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      isUser: true,
      sources: [],
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // Create placeholder for bot response
      const botMessageId = Date.now() + 1;
      let botText = "";
      let sources = [];

      setMessages((prev) => [
        ...prev,
        {
          id: botMessageId,
          text: "",
          isUser: false,
          sources: [],
        },
      ]);

      // Stream the response
      await chatAPI.streamMessage(
        input,
        { namespace, topK: 5 },
        (chunk, metadata) => {
          botText += chunk;
          if (metadata.sources) {
            sources = metadata.sources;
          }

          // Update the bot message
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === botMessageId ? { ...msg, text: botText, sources } : msg
            )
          );
        }
      );
    } catch (error) {
      console.error("Error sending message:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          text: "I'm sorry, I encountered an error while processing your request. Please try again.",
          isUser: false,
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Chat Assistant
            </h2>
            <p className="text-sm text-gray-500">Namespace: {namespace}</p>
          </div>
          <button
            onClick={() => (window.location.href = "/")}
            className="btn-secondary"
          >
            New Chatbot
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              sources={message.sources}
            />
          ))}

          {loading && (
            <div className="flex justify-start mb-4">
              <div className="flex gap-3 max-w-[80%]">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
                <div className="bg-white rounded-2xl px-4 py-3 shadow-md">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Box */}
      <div className="bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <div className="container mx-auto max-w-4xl">
          <InputBox
            value={input}
            onChange={setInput}
            onSubmit={handleSend}
            disabled={loading}
            loading={loading}
            placeholder="Ask a question about the website..."
          />
          <p className="text-xs text-gray-500 mt-2 text-center">
            Press Enter to send • Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
