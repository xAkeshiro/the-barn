'use client';

import { motion } from 'framer-motion';
import { journeyStops } from '@/lib/journey';

export default function MapDisplay() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-r from-bg-warm via-sky/20 to-forest/10 border-4 border-sky"
    >
      {/* Map background texture */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 20px,
            var(--sky) 20px,
            var(--sky) 21px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 20px,
            var(--sky) 20px,
            var(--sky) 21px
          )`
        }} />
      </div>

      {/* Journey path */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
        <motion.path
          d="M 10 40 Q 25 35, 35 30 T 55 25 T 75 20 T 90 15"
          fill="none"
          stroke="var(--wood)"
          strokeWidth="0.5"
          strokeDasharray="2,1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </svg>

      {/* Journey stops */}
      <div className="absolute inset-0">
        {journeyStops.map((stop, index) => {
          const positions = [
            { left: '10%', top: '75%' },
            { left: '30%', top: '60%' },
            { left: '50%', top: '50%' },
            { left: '70%', top: '40%' },
            { left: '85%', top: '25%' },
          ];
          const pos = positions[index] || positions[0];

          return (
            <motion.div
              key={stop.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.2 }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: pos.left, top: pos.top }}
            >
              <div className={`
                w-4 h-4 rounded-full border-2
                ${stop.type === 'start' ? 'bg-forest border-forest-light' :
                  stop.type === 'destination' ? 'bg-barn-red border-barn-red-dark' :
                  'bg-wood border-wood-light'}
              `} />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap">
                <span className="text-xs font-medium text-text bg-bg-cream/90 px-1 rounded">
                  {stop.name}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-bg-cream/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-sky">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-forest border border-forest-light" />
            <span>Start</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-wood border border-wood-light" />
            <span>Stop</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-barn-red border border-barn-red-dark" />
            <span>Home</span>
          </div>
        </div>
      </div>

      {/* Placeholder overlay */}
      <div className="absolute top-4 left-4 bg-bg-cream/80 backdrop-blur-sm px-4 py-2 rounded-lg border-2 border-dashed border-sky">
        <p className="text-text-light text-sm font-medium">Illustrated Map Coming Soon</p>
      </div>
    </motion.div>
  );
}
