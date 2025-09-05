import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, X, MessageCircle, User, Bot, Maximize2, Minimize2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

// Define the structure of a chat message
interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

// Helper function to manage the session ID, defined outside the component
const getSessionId = (): string => {
  let sessionId = localStorage.getItem('chatbotSessionId');
  if (!sessionId) {
    sessionId = uuidv4(); // Generate a new unique ID
    localStorage.setItem('chatbotSessionId', sessionId);
  }
  return sessionId;
};


const Chatbot: React.FC = () => {
  // State management for the component
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const savedMessages = localStorage.getItem('chatbotMessages');
    return savedMessages ? JSON.parse(savedMessages) : [];
  });
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Dynamic sizing for the chat window
  const maxHeight = `calc(100vh - 120px)`;
  const chatWidth = isExpanded ? 'min(600px, 90vw)' : 'min(384px, 90vw)';
  const chatHeight = isExpanded ? maxHeight : 'min(500px, 80vh)';

  // Your API Gateway endpoint
  const ENDPOINT = 'http://localhost:3001/chatbot/chat';

  // Effect to save messages to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('chatbotMessages', JSON.stringify(messages));
  }, [messages]);

  // Effect to automatically scroll to the latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Function to handle sending a message (with added debugging logs)
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // --- DEBUG LOGS ---
    console.log('--- Sending new message ---');
    const sessionId = getSessionId();
    console.log('Session ID:', sessionId);
    console.log('Question:', userMessage.text);

    try {
      console.log('Attempting to send request to backend...');
      const response = await axios.post<{ answer: string }>(
        ENDPOINT,
        { 
          question: userMessage.text,
          sessionId: sessionId 
        },
        { 
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          } 
        }
      );
      
      console.log('Backend response received:', response.data);

      const botMessage: ChatMessage = {
        id: Date.now() + 1,
        text: response.data.answer || "Received an empty answer.",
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
      console.log('Setting isLoading to false.');
      setIsLoading(false);
    }
  };

  // UI toggle functions
  const toggleChatbot = () => setIsOpen((prev) => !prev);
  const toggleSize = () => setIsExpanded((prev) => !prev);

  // Function to clear the chat history and session
  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear the conversation history?')) {
      setMessages([]);
      localStorage.removeItem('chatbotMessages');
      localStorage.removeItem('chatbotSessionId');
    }
  };

  // Helper to format the timestamp
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={toggleChatbot}
          className="bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-all duration-200 hover:scale-110"
          aria-label="Open chatbot"
        >
          <MessageCircle size={24} />
        </button>
      )}
      {isOpen && (
        <div 
          className="bg-white rounded-lg shadow-xl flex flex-col border border-gray-200 overflow-hidden transition-all duration-200"
          style={{ width: chatWidth, height: chatHeight }}
        >
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={20} className="text-white" />
              <h2 className="text-lg font-semibold">Chatbot Assistant</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={clearHistory} className="text-xs text-white hover:bg-blue-700 px-2 py-1 rounded" title="Clear history">
                Clear
              </button>
              <button onClick={toggleSize} className="hover:bg-blue-700 rounded-full p-1 transition-colors duration-200" aria-label={isExpanded ? "Minimize" : "Maximize"}>
                {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button onClick={toggleChatbot} className="hover:bg-blue-700 rounded-full p-1 transition-colors duration-200" aria-label="Close chatbot">
                <X size={20} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Bot size={48} className="mb-4 text-gray-300" />
                <p className="text-center">How can I help you today?</p>
              </div>
            ) : (
              messages.map((message) => (
                <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} gap-2`}>
                  {!message.isUser && (
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Bot size={16} className="text-blue-600" />
                    </div>
                  )}
                  <div className="flex flex-col max-w-[80%]">
                    <div className={`p-3 rounded-lg ${message.isUser ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'}`}>
                      <p className="whitespace-pre-wrap">{message.text}</p>
                    </div>
                    <span className={`text-xs mt-1 ${message.isUser ? 'text-right text-gray-500' : 'text-gray-400'}`}>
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