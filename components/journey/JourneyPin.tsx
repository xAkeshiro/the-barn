'use client';

import { motion } from 'framer-motion';
import type { JourneyStop } from '@/lib/journey';

interface JourneyPinProps {
  stop: JourneyStop;
  index: number;
  isLast?: boolean;
}

export default function JourneyPin({ stop, index, isLast = false }: JourneyPinProps) {
  const pinColors = {
    start: 'bg-forest border-forest-light text-white',
    stop: 'bg-wood border-wood-light text-white',
    destination: 'bg-barn-red border-barn-red-dark text-white',
  };

  const iconEmojis = {
    start: '🏠',
    stop: '📍',
    destination: '🏚️',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative flex gap-4"
    >
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${pinColors[stop.type]}`}>
          <span className="text-lg">{iconEmojis[stop.type]}</span>
        </div>
        {!isLast && (
          <div className="w-0.5 h-full min-h-[60px] bg-gradient-to-b from-sky to-transparent" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div className="flex items-center gap-2 mb-1">
          <h3
            className="font-semibold text-text text-lg"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            {stop.name}
          </h3>
          {stop.type === 'destination' && (
            <span className="px-2 py-0.5 bg-barn-red/10 text-barn-red text-xs rounded-full font-medium">
              Home
            </span>
          )}
        </div>
        <p className="text-text-light text-sm mb-2">{stop.location}</p>
        <p className="text-text text-sm">{stop.description}</p>
      </div>
    </motion.div>
  );
}
