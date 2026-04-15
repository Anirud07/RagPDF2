import { motion } from "framer-motion";
import ChatBox from "./components/ChatBox";
import UploadBox from "./components/UploadBox";
import { Cpu } from "lucide-react";

function App() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#030712] flex items-center justify-center font-['Inter']">
      {/* Background Stardust */}
      <div className="stardust-bg absolute inset-0 pointer-events-none"></div>
      
      {/* Glow Effects */}
      <div className="absolute top-[10%] left-[20%] w-[30vw] h-[30vw] bg-cyan-600 rounded-full blur-[150px] opacity-15 pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[10%] right-[20%] w-[30vw] h-[30vw] bg-blue-700/50 rounded-full blur-[150px] opacity-20 pointer-events-none mix-blend-screen"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel w-full max-w-6xl h-[90vh] flex flex-col rounded-2xl overflow-hidden relative z-10 mx-4 border border-white/10 shadow-2xl shadow-cyan-900/20"
      >
        {/* Glowing Top Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"></div>

        {/* Header */}
        <header className="flex items-center gap-4 py-4 px-6 border-b border-white/5 bg-white/5">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
          >
            <Cpu className="w-6 h-6 text-cyan-300" />
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold tracking-widest font-['Orbitron'] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
              RAG NEXUS
            </h1>
            <p className="text-[10px] text-cyan-200/50 tracking-[0.2em] uppercase font-semibold">Cognitive Document Engine</p>
          </div>
        </header>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Sidebar / Upload Area */}
          <div className="w-full md:w-[320px] border-r border-white/5 bg-black/20 flex flex-col">
             <div className="p-6">
                <h2 className="text-xs font-semibold text-gray-400 mb-4 tracking-wider uppercase">Data Ingestion</h2>
                <UploadBox />
             </div>
             
             <div className="mt-auto p-6 flex flex-col items-center justify-center opacity-40">
               <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent mb-3"></div>
               <p className="text-[10px] tracking-[0.1em] font-mono text-center">SYSTEM v2.4.9 ONLINE<br/>ALL RELAYS GREEN</p>
             </div>
          </div>
          
          {/* Chat Interface Area */}
          <div className="flex-1 flex flex-col overflow-hidden relative">
             <ChatBox />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default App;