'use client';

import { motion } from 'framer-motion';

export default function HeroDiorama() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative w-full max-w-4xl mx-auto aspect-[16/10] rounded-2xl overflow-hidden"
    >
      {/* Placeholder background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky/30 via-bg-cream to-forest/20 border-4 border-wood rounded-2xl">
        {/* Pixel art style decorations */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Simple barn silhouette */}
          <div className="relative">
            {/* Barn body */}
            <div className="w-32 h-24 bg-barn-red rounded-sm relative">
              {/* Barn roof */}
              <div
                className="absolute -top-8 left-1/2 -translate-x-1/2 w-0 h-0"
                style={{
                  borderLeft: '72px solid transparent',
                  borderRight: '72px solid transparent',
                  borderBottom: '32px solid var(--barn-red-dark)',
                }}
              />
              {/* Barn door */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-16 bg-wood rounded-t-full" />
              {/* Windows */}
              <div className="absolute top-4 left-4 w-6 h-6 bg-sky/50 border-2 border-wood" />
              <div className="absolute top-4 right-4 w-6 h-6 bg-sky/50 border-2 border-wood" />
            </div>
            {/* Ground */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-4 bg-forest rounded-full opacity-30" />
          </div>
        </div>

        {/* Decorative trees */}
        <div className="absolute bottom-8 left-8">
          <div className="w-8 h-12 bg-forest rounded-t-full" />
          <div className="w-2 h-4 bg-wood mx-auto" />
        </div>
        <div className="absolute bottom-8 right-8">
          <div className="w-10 h-16 bg-forest-light rounded-t-full" />
          <div className="w-2 h-4 bg-wood mx-auto" />
        </div>

        {/* Clouds */}
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-8 left-12 flex gap-1"
        >
          <div className="w-8 h-4 bg-white/60 rounded-full" />
          <div className="w-6 h-4 bg-white/60 rounded-full -ml-2" />
        </motion.div>
        <motion.div
          animate={{ x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-12 right-16 flex gap-1"
        >
          <div className="w-6 h-3 bg-white/50 rounded-full" />
          <div className="w-8 h-3 bg-white/50 rounded-full -ml-2" />
        </motion.div>

        {/* Placeholder text */}
        <div className="absolute inset-0 flex items-end justify-center pb-8">
          <div className="bg-bg-cream/80 backdrop-blur-sm px-6 py-3 rounded-lg border-2 border-dashed border-wood">
            <p className="text-text-light text-sm font-medium">Spline Scene Coming Soon</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
