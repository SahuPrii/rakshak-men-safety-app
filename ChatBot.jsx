import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import { X, Send, Bot } from "lucide-react";
import axios from "axios";

const Chatbot = () => {
  const { isChatOpen, setIsChatOpen } = useContext(AuthContext);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Rakshak AI 🛡️. I'm here to help you with safety tips, mental health support, legal information, and more. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/chat`,
        { message: input }
      );
      const botMessage = {
        role: "assistant",
        content: res.data.reply || "I'm here for you. Please try again.",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  if (!isChatOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-blue-200">
      {/* Header */}
      <div className="bg-[#1565C0] text-white flex items-center justify-between p-4 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <Bot size={22} />
          <span className="font-bold text-lg">Rakshak AI</span>
        </div>
        <button onClick={() => setIsChatOpen(false)}>
          <X size={22} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-4 py-2 rounded-xl text-sm max-w-[75%] ${
                msg.role === "user"
                  ? "bg-[#1565C0] text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-500 px-4 py-2 rounded-xl text-sm animate-pulse">
              Typing...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
        />
        <button
          onClick={sendMessage}
          className="bg-[#1565C0] text-white p-2 rounded-lg hover:bg-blue-700"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
