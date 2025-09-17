import React from 'react';
import { motion } from 'framer-motion';

interface WaveAnimationProps {
  className?: string;
  variant?: 'hero' | 'divider' | 'background';
}

const WaveAnimation: React.FC<WaveAnimationProps> = ({ 
  className = '', 
  variant = 'divider' 
}) => {
  const waveVariants = {
    hero: {
      height: '100vh',
      waves: 4,
      amplitude: 80,
      colors: ['#0077b6', '#00b4d8', '#90e0ef', '#caf0f8']
    },
    divider: {
      height: '120px',
      waves: 3,
      amplitude: 40,
      colors: ['#0077b6', '#00b4d8', '#90e0ef']
    },
    background: {
      height: '100%',
      waves: 5,
      amplitude: 60,
      colors: ['#0077b6', '#00b4d8', '#90e0ef', '#caf0f8', '#e0f7ff']
    }
  };

  const config = waveVariants[variant];

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ height: config.height }}>
      {Array.from({ length: config.waves }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(45deg, ${config.colors[index] || '#0077b6'}40, ${config.colors[index] || '#0077b6'}20)`,
            clipPath: `polygon(0 ${50 + (index * 10)}%, 100% ${40 + (index * 15)}%, 100% 100%, 0% 100%)`,
            zIndex: config.waves - index
          }}
          animate={{
            transform: [
              `translateX(-${config.amplitude}px)`,
              `translateX(${config.amplitude}px)`,
              `translateX(-${config.amplitude}px)`
            ]
          }}
          transition={{
            duration: 4 + index * 0.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
      
      {/* Floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, -60, -20],
            opacity: [0.3, 0.8, 0.3],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
};

export default WaveAnimation;