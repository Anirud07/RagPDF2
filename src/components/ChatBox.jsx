import { useState, useRef, useEffect } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";
import Loader from "./Loader";
import { Send, Zap } from "lucide-react";

const ChatBox = () => {
  const [messages, setMessages] = useState([
    { role: "bot", text: "System initialized. RAG Engine is ready. Please upload your documents first, then query the Nexus." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
      const res = await axios.post(`${API_URL}/chat/?query=${encodeURIComponent(input)}`);
      const botMessage = { 
        role: "bot", 
        text: res.data.answer || res.data.response || "No response generated.",
        citations: res.data.citations || [] 
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error", error);
      setMessages((prev) => [...prev, { role: "bot", text: "Error: Neural link disconnected. Please try again or check backend." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black/40 h-full relative">
      {/* Top Gradient Overlay for smooth scroll fading */}
      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-black/50 to-transparent z-10 pointer-events-none"></div>
      
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto pt-6 px-6 pb-24 space-y-6 scroll-smooth">
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} msg={msg} />
        ))}
        {loading && (
          <div className="pb-4">
            <Loader />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Box */}
      <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/80 to-transparent">
        <div className="glass-panel p-2 flex gap-3 max-w-4xl mx-auto rounded-2xl relative">
          <div className="flex items-center pl-4 opacity-50">
            <Zap className="w-5 h-5 text-cyan-400" />
          </div>
          <input
            className="flex-1 bg-transparent border-none text-white focus:ring-0 focus:outline-none placeholder-gray-500 font-light"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Query the system..."
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="p-3 bg-cyan-600 hover:bg-cyan-500 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:hover:bg-cyan-600 group flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.6)]"
          >
             <Send className="w-5 h-5 text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;