import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, MessageSquare, BookOpen, ExternalLink } from 'lucide-react';
import { ChatMessage, PDFDocument } from '../types';

interface ChatInterfaceProps {
  selectedDocument: PDFDocument | null;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isTyping: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  selectedDocument,
  messages,
  onSendMessage,
  isTyping
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedDocument || isTyping) return;
    
    onSendMessage(input.trim());
    setInput('');
  };

  if (!selectedDocument) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-lg">
        <div className="text-center text-gray-500">
          <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-medium mb-2">Ready to Chat!</h3>
          <p className="text-sm">Select a document to start asking questions</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            <Bot className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">Chat about: {selectedDocument.name}</h3>
            <p className="text-sm text-gray-600">{selectedDocument.pageCount} pages • Ask me anything!</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p className="text-lg mb-2">Start a conversation!</p>
            <p className="text-sm">Ask questions about your PDF content</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <div className="flex items-start space-x-2">
                  {message.type === 'assistant' && (
                    <Bot className="w-4 h-4 mt-1 text-indigo-600" />
                  )}
                  {message.type === 'user' && (
                    <User className="w-4 h-4 mt-1 text-white" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm">{message.content}</p>
                    {message.pageReferences && message.pageReferences.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {message.pageReferences.map((page) => (
                          <span
                            key={page}
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                              message.type === 'user'
                                ? 'bg-indigo-500 text-indigo-100'
                                : 'bg-indigo-100 text-indigo-700'
                            }`}
                          >
                            <BookOpen className="w-3 h-3 mr-1" />
                            Page {page}
                          </span>
                        ))}
                      </div>
                    )}
                    {message.answerType && (
                      <div className="mt-1">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          message.type === 'user'
                            ? 'bg-indigo-400 text-indigo-100'
                            : message.answerType === 'exam'
                            ? 'bg-orange-100 text-orange-700'
                            : message.answerType === 'quick'
                            ? 'bg-emerald-100 text-emerald-700'
                            : message.answerType === 'detailed'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {message.answerType === 'exam' && '📝 Exam Style'}
                          {message.answerType === 'quick' && '⚡ Quick'}
                          {message.answerType === 'detailed' && '🔍 Detailed'}
                          {message.answerType === 'quiz' && '❓ Quiz'}
                        </span>
                      </div>
                    )}
                    <p className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-indigo-200' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <Bot className="w-4 h-4 text-indigo-600" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200">
        <div className="flex space-x-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your document..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;