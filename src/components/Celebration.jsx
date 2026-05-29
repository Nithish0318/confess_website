import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Camera, Share2, RotateCcw, Award } from 'lucide-react';
import { playPop, playChime } from '../utils/synth';

export default function Celebration({ onPlayAgain }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Blast gorgeous confetti on page mount
    launchConfettiBlast();
    const interval = setInterval(launchConfettiBlast, 3000);
    return () => clearInterval(interval);
  }, []);

  const launchConfettiBlast = () => {
    const colors = ['#ff7295', '#ff4071', '#ff9ebe', '#ffd9e3', '#6ee7b7', '#fef08a'];
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors
    });
  };

  const handleShare = () => {
    playPop();
    const shareText = `OMG! I officially clicked YES! 🥺💖 Forever mode is unlocked! 🔐 Check it out: ${window.location.href}`;
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSaveMemory = () => {
    playPop();
    // Download the beautiful visual confession template image!
    const link = document.createElement('a');
    link.href = '/romance_template.png';
    link.download = `Romance_Confession_Memory_💖.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#ffa9c5] via-[#ff789e] to-[#ff628e] relative overflow-hidden select-none">
      
      {/* Drifting star/heart particles in the background */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 10}px`
            }}
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.3, 0.9, 0.3],
              rotate: [0, 360]
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            {Math.random() > 0.5 ? '✨' : '💖'}
          </motion.div>
        ))}
      </div>

      {/* Main card container built for visual excellence */}
      <div className="w-full max-w-md flex flex-col items-center z-10 px-2 py-4">
        
        {/* Playful top title text */}
        <motion.div
          initial={{ scale: 0.6, y: -20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 12 }}
          className="text-center mb-2"
        >
          <span className="block text-white text-3xl font-black font-display tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)] uppercase">
            YAYYY!
          </span>
          
          {/* 3D Sticker style heading to match screenshot */}
          <h1 
            className="text-5xl sm:text-6xl font-black text-white font-display uppercase tracking-wider relative z-10"
            style={{
              textShadow: "0px 0px 0px #fff, -3px -3px 0 #fb7185, 3px -3px 0 #fb7185, -3px 3px 0 #fb7185, 3px 3px 0 #fb7185, 5px 5px 0px #e11d48, 6px 6px 12px rgba(0,0,0,0.25)"
            }}
          >
            You Said YES!
          </h1>
          
          <p className="text-indigo-950 font-bold text-sm sm:text-base mt-2 flex items-center justify-center gap-1">
            My heart just did a happy dance! <span className="animate-bounce">💖</span>
          </p>
        </motion.div>

        {/* Chibi hugging couple inside a glowing heart backdrop */}
        <div className="relative w-64 h-64 flex items-center justify-center my-2">
          
          {/* Inner Glowing Aura Heart */}
          <div className="absolute inset-0 bg-[#fff5f7] rounded-full filter blur-3xl opacity-50 shadow-[0_0_100px_40px_#fff]"></div>
          
          {/* Glowing heart ring outline */}
          <svg className="absolute w-72 h-72 pointer-events-none drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" viewBox="0 0 100 100">
            <path
              d="M 50,30 C 40,10 10,15 10,40 C 10,65 50,90 50,90 C 50,90 90,65 90,40 C 90,15 60,10 50,30 Z"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeDasharray="4 2"
              className="opacity-75 animate-pulse"
            />
          </svg>

          {/* Floating mini hearts around couple */}
          <div className="absolute inset-0 pointer-events-none">
            <span className="absolute left-6 top-16 text-pink-400 text-xl animate-bounce">💖</span>
            <span className="absolute right-8 top-12 text-pink-400 text-2xl animate-pulse">💗</span>
            <span className="absolute left-10 bottom-16 text-pink-400 text-lg animate-bounce">💕</span>
            <span className="absolute right-12 bottom-20 text-pink-400 text-xl animate-pulse">💝</span>
          </div>

          {/* Dynamic chibi sticker image with shadow */}
          <motion.div
            initial={{ scale: 0.8, rotate: -5 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-48 h-48 rounded-full border-4 border-white overflow-hidden shadow-[0_12px_24px_rgba(0,0,0,0.15)] bg-white relative z-10"
          >
            <img
              src="/hugging_chibi.png"
              alt="Chibi hugging couple"
              className="w-full h-full object-cover scale-105"
            />
          </motion.div>
        </div>

        {/* Center custom text banner draped over the couple bottom */}
        <div 
          className="bg-gradient-to-r from-[#ff4d79] via-[#ff658e] to-[#ff4d79] text-white font-extrabold italic px-8 py-2 rounded-2xl border-4 border-white shadow-[0_6px_20px_rgba(225,29,72,0.3)] z-20 -mt-6 transform rotate-[-2deg] tracking-wide text-lg sm:text-xl font-display flex items-center gap-1.5"
        >
          I Knew It! 💖
        </div>

        {/* Formatted confession card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full bg-white/95 rounded-3xl border-4 border-rose-100 p-6 shadow-[0_12px_36px_rgba(225,29,72,0.15)] text-center relative mt-5"
        >
          <h3 className="text-rose-500 font-extrabold text-base tracking-widest uppercase flex items-center justify-center gap-1.5 font-display">
            Officially Accepted! 👑
          </h3>
          
          {/* Dashed line matching image */}
          <div className="border-t-2 border-dashed border-rose-200/70 my-3"></div>
          
          <p className="text-gray-600 font-semibold text-xs sm:text-sm leading-relaxed italic px-2">
            💕 "You're not just my favorite notification, <br />
            you're my favorite everything.." 💕
          </p>
          
          {/* Heart separator matching image */}
          <div className="text-rose-400 text-base mt-3 animate-pulse">❤️</div>
        </motion.div>

        {/* Exact button row matching the image */}
        <div className="w-full flex flex-row items-center justify-between gap-1.5 xs:gap-2 sm:gap-3 mt-6 z-20">
          
          {/* Button 1: Save Memory 📸 */}
          <button
            onClick={handleSaveMemory}
            className="flex-1 py-2.5 bg-white hover:bg-rose-50 text-indigo-950 font-extrabold rounded-2xl border-2 border-rose-200 flex items-center justify-center gap-1 shadow-[0_4px_12px_rgba(244,63,94,0.08)] text-[10px] xs:text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95"
          >
            <Camera className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-pink-500 shrink-0" />
            Save Memory
          </button>

          {/* Button 2: Share the Love 💖 */}
          <button
            onClick={handleShare}
            className="flex-[1.2] py-3 bg-gradient-to-r from-[#ff4d79] to-[#ff7195] hover:from-[#ff3a6b] hover:to-[#ff5c84] text-white font-extrabold rounded-full border-2 border-white shadow-[0_6px_16px_rgba(225,29,72,0.3)] flex items-center justify-center gap-1 text-[10px] xs:text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95 active:shadow-[0_2px_8px_rgba(225,29,72,0.3)]"
          >
            <Share2 className="w-3.5 h-3.5 xs:w-4 xs:h-4 shrink-0" />
            {copied ? "Copied!" : "Share the Love"}
          </button>

          {/* Button 3: Play Again 🔄 */}
          <button
            onClick={onPlayAgain}
            className="flex-1 py-2.5 bg-white hover:bg-rose-50 text-indigo-950 font-extrabold rounded-2xl border-2 border-rose-200 flex items-center justify-center gap-1 shadow-[0_4px_12px_rgba(244,63,94,0.08)] text-[10px] xs:text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-pink-500 shrink-0" />
            Play Again
          </button>
        </div>

        {/* Footer text matching the image */}
        <div className="mt-6 text-center select-none z-10 flex flex-col items-center">
          <span className="text-white/95 font-display text-sm font-extrabold tracking-wider italic flex items-center gap-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]">
            Forever mode unlocked! 🔐💕
          </span>
        </div>

      </div>

      {/* Fluffy pink cotton-candy clouds at the bottom */}
      <div className="absolute bottom-[-40px] left-[-50px] right-[-50px] h-32 pointer-events-none z-0 flex items-end justify-between opacity-70">
        <div className="w-80 h-32 bg-white/30 backdrop-blur-sm rounded-full filter blur-2xl"></div>
        <div className="w-[450px] h-40 bg-white/40 backdrop-blur-sm rounded-full filter blur-3xl -mx-20"></div>
        <div className="w-80 h-32 bg-white/30 backdrop-blur-sm rounded-full filter blur-2xl"></div>
      </div>
      
    </div>
  );
}
