import React from "react";
import ReactMarkdown from "react-markdown";

const ChatBubble = ({ message, isUser, sources = [] }) => {
  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } mb-4 fade-in`}
    >
      <div
        className={`flex gap-3 max-w-[80%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
            isUser ? "bg-primary-600" : "bg-gray-300"
          }`}
        >
          {isUser ? (
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          ) : (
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
          )}
        </div>

        {/* Message */}
        <div
          className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
        >
          <div
            className={`rounded-2xl px-4 py-3 ${
              isUser
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-900 shadow-md"
            }`}
          >
            {typeof message === "string" ? (
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown>{message}</ReactMarkdown>
              </div>
            ) : (
              <div className="whitespace-pre-wrap">{message}</div>
            )}
          </div>

          {/* Sources */}
          {!isUser && sources && sources.length > 0 && (
            <div className="mt-2 space-y-1">
              <p className="text-xs text-gray-500 font-medium">Sources:</p>
              {sources.map((source, index) => (
                <a
                  key={index}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-primary-600 hover:text-primary-700 hover:underline"
                  title={`Relevance: ${(source.score * 100).toFixed(1)}%`}
                >
                  [{index + 1}] {source.title || source.url}
                </a>
              ))}
            </div>
          )}

          {/* Timestamp */}
          <span className="text-xs text-gray-400 mt-1">
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
