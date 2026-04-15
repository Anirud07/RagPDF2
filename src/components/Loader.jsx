import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="flex items-center gap-2 p-4 max-w-[fit-content]">
      <motion.div 
        animate={{ height: ["8px", "24px", "8px"] }} 
        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
        className="w-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"
      />
      <motion.div 
        animate={{ height: ["8px", "24px", "8px"] }} 
        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
        className="w-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"
      />
      <motion.div 
        animate={{ height: ["8px", "24px", "8px"] }} 
        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
        className="w-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"
      />
      <span className="ml-3 text-xs text-cyan-400/80 font-mono uppercase tracking-widest animate-pulse">Processing</span>
    </div>
  );
};

export default Loader;