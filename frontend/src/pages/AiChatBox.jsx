import React, { useState, useRef, useEffect } from 'react';
import '../styling/aichatbox.css'; // Separate CSS file

const AIChatbox = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI assistant. How can I help you today?", sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage = { id: Date.now(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = { 
        id: Date.now() + 1, 
        text: "That's interesting! Tell me more about that.", 
        sender: 'ai' 
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chatbox-container">
      <div className="chatbox-card">
        {/* Header */}
        <div className="chatbox-header">
          <div className="header-avatar">
            <span className="ai-icon">🤖</span>
          </div>
          <div className="header-info">
            <h3>AI Assistant</h3>
            <span className="status online">● Online</span>
          </div>
          <button className="header-actions">
            <span>⋯</span>
          </button>
        </div>

        {/* Messages */}
        <div className="chatbox-messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender === 'user' ? 'user-message' : 'ai-message'}`}
            >
              {msg.sender === 'ai' && (
                <span className="message-avatar">🤖</span>
              )}
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span className="message-time">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              {msg.sender === 'user' && (
                <span className="message-avatar user-avatar">👤</span>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="message ai-message typing-indicator">
              <span className="message-avatar">🤖</span>
              <div className="message-bubble typing-bubble">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="chatbox-input">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message..."
            rows="1"
            className="input-field"
          />
          <button 
            onClick={handleSendMessage} 
            className="send-button"
            disabled={!inputText.trim()}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChatbox;