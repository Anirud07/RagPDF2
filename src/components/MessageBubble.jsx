import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Cpu, BookOpen, ChevronDown } from "lucide-react";

const MessageBubble = ({ msg }) => {
  const isUser = msg.role === "user";
  const [showCitations, setShowCitations] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div className={`flex gap-4 max-w-[85%] ${isUser ? "flex-row-reverse" : "flex-row"}`}>
        
        {/* Avatar */}
        <div className="flex-shrink-0 flex items-end">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg border ${
            isUser 
              ? "bg-blue-600/20 border-blue-500/30 text-blue-400" 
              : "bg-cyan-600/20 border-cyan-500/30 text-cyan-400"
          }`}>
            {isUser ? <User className="w-5 h-5" /> : <Cpu className="w-5 h-5" />}
          </div>
        </div>

        {/* Message Content */}
        <div
          className={`px-5 py-4 rounded-2xl relative backdrop-blur-md shadow-xl flex flex-col ${
            isUser
              ? "bg-blue-600/10 border border-blue-500/20 text-blue-50 rounded-br-sm"
              : "bg-white/5 border border-white/5 text-gray-200 rounded-bl-sm"
          }`}
        >
          <p className="font-light leading-relaxed whitespace-pre-wrap tracking-wide text-[15px]">
            {msg.text}
          </p>

          {/* Citations block for bot */}
          {!isUser && msg.citations && msg.citations.length > 0 && (
            <div className="mt-4 pt-3 border-t border-cyan-500/20">
              <button 
                onClick={() => setShowCitations(!showCitations)}
                className="flex items-center gap-2 text-xs font-medium text-cyan-400/80 hover:text-cyan-300 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Sources & Citations ({msg.citations.length})</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showCitations ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {showCitations && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-3 space-y-2"
                  >
                    {msg.citations.map((snippet, idx) => (
                      <div key={idx} className="bg-cyan-950/30 border border-cyan-800/30 rounded-lg p-3 text-xs text-cyan-100/70 font-mono italic leading-relaxed">
                        <span className="text-cyan-500 font-bold mr-2">[{idx + 1}]</span>
                        "{snippet.length > 300 ? snippet.slice(0, 300) + '...' : snippet}"
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          
          {/* Subtle glowing edge for Bot */}
          {!isUser && (
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent"></div>
          )}
          {/* Subtle glowing edge for User */}
          {isUser && (
            <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-blue-500/50 to-transparent"></div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;