import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import { playPop } from '../utils/synth';

export default function FakeErrorPopup({ 
  id, 
  title = "System Alert ⚠️", 
  message = "Action Blocked: Love option is mandatory!", 
  x, 
  y, 
  onClose 
}) {
  const handleClose = () => {
    playPop();
    onClose(id);
  };

  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0, y: y + 20 }}
      animate={{ scale: 1, opacity: 1, y: y }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: 'spring', damping: 15, stiffness: 200 }}
      className="fixed z-40 w-80 bg-white border-4 border-indigo-950 rounded-2xl shadow-[6px_6px_0px_0px_#4f46e5] overflow-hidden font-sans"
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
    >
      {/* Title bar */}
      <div className="bg-indigo-950 px-4 py-2 flex items-center justify-between text-white font-bold select-none">
        <span className="text-sm tracking-wider font-display">{title}</span>
        <button 
          onClick={handleClose}
          className="text-pink-400 hover:text-pink-300 transition-colors p-0.5 rounded hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body content */}
      <div className="p-5 flex flex-col items-center text-center gap-3 bg-pink-50">
        <div className="p-3 bg-pink-100 rounded-full border-2 border-indigo-950 animate-bounce">
          <AlertCircle className="w-8 h-8 text-pink-500" />
        </div>
        <p className="font-semibold text-indigo-950 text-sm leading-relaxed">
          {message}
        </p>
        
        <button
          onClick={handleClose}
          className="mt-2 w-full py-2 px-4 bg-pink-500 hover:bg-pink-400 text-white font-bold rounded-xl border-2 border-indigo-950 shadow-[3px_3px_0px_0px_#1e1b4b] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#1e1b4b] transition-all cursor-pointer text-xs uppercase tracking-widest"
        >
          Fine, let me reconsider 🥺
        </button>
      </div>
    </motion.div>
  );
}
