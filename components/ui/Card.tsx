'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  accent?: 'red' | 'forest' | 'wood' | 'sky' | 'gold';
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export default function Card({
  children,
  variant = 'default',
  accent = 'red',
  className = '',
  onClick,
  hoverable = false,
}: CardProps) {
  const baseStyles = 'rounded-xl overflow-hidden';

  const variants = {
    default: 'bg-bg-cream',
    elevated: 'bg-white shadow-lg',
    outlined: 'bg-bg-cream border-2',
  };

  const accents = {
    red: 'border-barn-red',
    forest: 'border-forest',
    wood: 'border-wood',
    sky: 'border-sky',
    gold: 'border-gold',
  };

  const accentBg = {
    red: 'hover:shadow-barn-red/20',
    forest: 'hover:shadow-forest/20',
    wood: 'hover:shadow-wood/20',
    sky: 'hover:shadow-sky/20',
    gold: 'hover:shadow-gold/20',
  };

  return (
    <motion.div
      whileHover={hoverable ? { y: -4, scale: 1.01 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
      onClick={onClick}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${variant === 'outlined' ? accents[accent] : ''}
        ${hoverable ? `cursor-pointer shadow-lg ${accentBg[accent]}` : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
