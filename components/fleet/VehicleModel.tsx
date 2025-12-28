'use client';

import { motion } from 'framer-motion';

interface VehicleModelProps {
  vehicleName: string;
  vehicleType: 'military' | 'project' | 'classic';
}

export default function VehicleModel({ vehicleName, vehicleType }: VehicleModelProps) {
  const typeEmojis = {
    military: '🚙',
    project: '🔧',
    classic: '🚗',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-b from-sky/20 via-bg-cream to-forest/10 border-4 border-forest"
    >
      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-forest/20 to-transparent" />

      {/* Vehicle placeholder */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center"
        >
          <span className="text-8xl block mb-4">{typeEmojis[vehicleType]}</span>
          <div className="bg-bg-cream/90 backdrop-blur-sm px-6 py-3 rounded-lg border-2 border-dashed border-forest">
            <p className="text-text-light text-sm font-medium">3D Model / GIF Coming Soon</p>
            <p className="text-text text-xs mt-1">{vehicleName}</p>
          </div>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-3 left-3 w-8 h-8 border-l-4 border-t-4 border-forest/30 rounded-tl-lg" />
      <div className="absolute top-3 right-3 w-8 h-8 border-r-4 border-t-4 border-forest/30 rounded-tr-lg" />
      <div className="absolute bottom-3 left-3 w-8 h-8 border-l-4 border-b-4 border-forest/30 rounded-bl-lg" />
      <div className="absolute bottom-3 right-3 w-8 h-8 border-r-4 border-b-4 border-forest/30 rounded-br-lg" />
    </motion.div>
  );
}
