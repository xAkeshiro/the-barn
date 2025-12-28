'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  accent?: 'red' | 'forest' | 'wood' | 'sky' | 'gold';
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  accent = 'red',
  centered = true,
  className = '',
}: SectionHeaderProps) {
  const accentColors = {
    red: 'text-barn-red',
    forest: 'text-forest',
    wood: 'text-wood',
    sky: 'text-sky',
    gold: 'text-gold',
  };

  const underlineColors = {
    red: 'bg-barn-red',
    forest: 'bg-forest',
    wood: 'bg-wood',
    sky: 'bg-sky',
    gold: 'bg-gold',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      <h2
        className={`text-3xl md:text-4xl font-bold mb-3 ${accentColors[accent]}`}
        style={{ fontFamily: 'var(--font-fraunces), serif' }}
      >
        {title}
      </h2>
      <div className={`w-16 h-1 ${underlineColors[accent]} ${centered ? 'mx-auto' : ''} rounded-full mb-4`} />
      {subtitle && (
        <p className="text-text-light text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
