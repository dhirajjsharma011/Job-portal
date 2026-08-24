import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai"; // 1. SDK ko import kiya
import "../styling/aichatbox.css";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

const AiChatBox = () => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages]  = useState([
    {
      sender: "bot",
      text: "Hello! How can I help you?",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    // User ka message screen par add karein
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      // 3. Kisi fetch/backend ki zaroorat nahi, seedha Gemini ko call karein
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userMessage,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: response.text, 
        },
      ]);
    } catch (error) {
      console.error("Gemini Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Something went wrong while connecting to Gemini.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="chat-container">
      <h2>AI Assistant</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.sender === "user" ? "user-message" : "bot-message"
            }
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="bot-message">
            AI is typing...
          </div>
        )}
      </div>

      <div className="input-area">
        <input
          type="text"
          value={message}
          placeholder="Ask something..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default AiChatBox;