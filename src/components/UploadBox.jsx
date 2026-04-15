import { useState } from "react";
import axios from "axios";
import { UploadCloud, CheckCircle2, FileText, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const UploadBox = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setIsUploading(true);
    setUploadSuccess(false);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
      await axios.post(`${API_URL}/upload/`, formData);
      setUploadSuccess(true);
      setTimeout(() => {
        setUploadSuccess(false);
        setFileName("");
      }, 3000);
    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to upload the file.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="relative group">
      <input 
        type="file" 
        onChange={handleUpload} 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        accept=".pdf,.txt,.docx"
        disabled={isUploading}
      />
      
      <motion.div 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl transition-all duration-300 ${
          uploadSuccess 
            ? 'border-green-500/50 bg-green-500/10' 
            : 'border-cyan-500/30 bg-cyan-950/20 group-hover:block group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.15)] group-hover:bg-cyan-900/30'
        }`}
      >
        {isUploading ? (
          <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-3" />
        ) : uploadSuccess ? (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
            <CheckCircle2 className="w-10 h-10 text-green-400 mb-3 drop-shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
          </motion.div>
        ) : (
          <UploadCloud className="w-10 h-10 text-cyan-400 mb-3 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
        )}
        
        <div className="text-center font-medium">
          {isUploading ? (
            <span className="text-cyan-300 text-sm">Uploading Coroutines...</span>
          ) : uploadSuccess ? (
            <span className="text-green-400 text-sm">Data Ingested</span>
          ) : (
            <>
              <span className="text-cyan-100 block text-sm">Drag & Drop</span>
              <span className="text-xs text-gray-400 mt-1 block">or click to browse</span>
            </>
          )}
        </div>
      </motion.div>

      {fileName && !isUploading && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-3 backdrop-blur"
        >
          <FileText className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-gray-300 truncate font-mono">{fileName}</span>
        </motion.div>
      )}
    </div>
  );
};

export default UploadBox;