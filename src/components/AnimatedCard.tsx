import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ 
  children, 
  className = '', 
  delay = 0,
  hover = true 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={hover ? { scale: 1.05, y: -5 } : {}}
      className={`bg-white/5 backdrop-blur-md rounded-3xl p-6 hover:bg-white/10 transition-all duration-300 border border-white/10 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;