import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HEART_COLORS = [
  'text-pink-300/40',
  'text-rose-300/40',
  'text-purple-300/40',
  'text-pink-400/30',
  'text-rose-400/30',
  'text-indigo-300/30',
];

const HEART_SHAPES = [
  '💖', '❤️', '💕', '💗', '💘', '💝'
];

export default function BackgroundHearts({ density = 25 }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate static details for floating hearts to avoid mismatch during hydration/render
    const initialHearts = Array.from({ length: density }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of screen width
      size: Math.random() * 24 + 16, // 16px to 40px
      delay: Math.random() * 8, // start delay in seconds
      duration: Math.random() * 10 + 10, // speed (10s to 20s)
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
      shape: HEART_SHAPES[Math.floor(Math.random() * HEART_SHAPES.length)],
      sway: Math.random() * 40 + 20, // horizontal drift amount
    }));
    setHearts(initialHearts);
  }, [density]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={`absolute bottom-[-50px] font-sans ${heart.color}`}
          style={{
            left: `${heart.x}%`,
            fontSize: `${heart.size}px`,
          }}
          initial={{ y: 0, x: 0, opacity: 0, scale: 0.5 }}
          animate={{
            y: '-110vh',
            x: [0, heart.sway, -heart.sway, 0],
            opacity: [0, 0.8, 0.8, 0],
            scale: [0.5, 1, 1, 0.5],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'linear',
          }}
        >
          {heart.shape}
        </motion.div>
      ))}
    </div>
  );
}
