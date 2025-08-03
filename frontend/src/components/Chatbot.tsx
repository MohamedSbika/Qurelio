import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, X, MessageCircle, User, Bot, Maximize2, Minimize2 } from 'lucide-react';

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

const Chatbot: React.FC = () => {
  // Load saved messages from localStorage or initialize empty array
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const savedMessages = localStorage.getItem('chatbotMessages');
    return savedMessages ? JSON.parse(savedMessages) : [];
  });
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Calculate max height based on viewport
  const maxHeight = `calc(100vh - 120px)`; // 120px accounts for header + margins
  const chatWidth = isExpanded ? 'min(600px, 90vw)' : 'min(384px, 90vw)';
  const chatHeight = isExpanded ? maxHeight : 'min(500px, 80vh)';

  const ENDPOINT = 'http://localhost:3001/chatbot/chat';

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('chatbotMessages', JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(), // Using timestamp for unique ID
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await axios.post<{ answer: string }>(
        ENDPOINT,
        { question: userMessage.text },
        { 
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          } 
        }
      );

      const botMessage: ChatMessage = {
        id: Date.now() + 1,
        text: response.data.answer,
        isUser: false,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error fetching chatbot response:', error);
      const errorMessage: ChatMessage = {
        id: Date.now() + 1,
        text: 'Sorry, an error occurred. Please try again.',
        isUser: false,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChatbot = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleSize = () => {
    setIsExpanded((prev) => !prev);
  };

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear the conversation history?')) {
      setMessages([]);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Chatbot Button */}
      {!isOpen && (
        <button
          onClick={toggleChatbot}
          className="bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-all duration-200 hover:scale-110"
          aria-label="Open chatbot"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chatbot Panel */}
      {isOpen && (
        <div 
          className="bg-white rounded-lg shadow-xl flex flex-col border border-gray-200 overflow-hidden transition-all duration-200"
          style={{
            width: chatWidth,
            height: chatHeight,
          }}
        >
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={20} className="text-white" />
              <h2 className="text-lg font-semibold">Chatbot Assistant</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearHistory}
                className="text-xs text-white hover:bg-blue-700 px-2 py-1 rounded"
                title="Clear history"
              >
                Clear
              </button>
              <button 
                onClick={toggleSize}
                className="hover:bg-blue-700 rounded-full p-1 transition-colors duration-200"
                aria-label={isExpanded ? "Réduire" : "Agrandir"}
              >
                {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button 
                onClick={toggleChatbot} 
                className="hover:bg-blue-700 rounded-full p-1 transition-colors duration-200"
                aria-label="Close chatbot"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Bot size={48} className="mb-4 text-gray-300" />
                <p className="text-center">How can I help you today?</p>
                <p className="text-sm mt-2">Ask me anything!</p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} gap-2`}
                >
                  {!message.isUser && (
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Bot size={16} className="text-blue-600" />
                    </div>
                  )}
                  <div className="flex flex-col max-w-[80%]">
                    <div
                      className={`p-3 rounded-lg ${
                        message.isUser
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'
                      }`}
                    >
                      <p>{message.text}</p>
                    </div>
                    <span
                      className={`text-xs mt-1 ${
                        message.isUser ? 'text-right text-gray-500' : 'text-gray-400'
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                  {message.isUser && (
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <User size={16} className="text-white" />
                    </div>
                  )}
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start gap-2">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <Bot size={16} className="text-blue-600" />
                </div>
                <div className="bg-white text-gray-800 p-3 rounded-lg rounded-tl-none border border-gray-200">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-4 border-t bg-white">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                disabled={isLoading}
                autoFocus
              />
              <button
                type="submit"
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors duration-200"
                disabled={isLoading || !inputText.trim()}
                aria-label="Send message"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;