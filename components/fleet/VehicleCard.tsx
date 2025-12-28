'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Vehicle } from '@/lib/vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const typeBadgeColors = {
  military: 'bg-forest text-white',
  project: 'bg-wood text-white',
  classic: 'bg-gold text-white',
};

const typeLabels = {
  military: 'Military',
  project: 'Project',
  classic: 'Classic',
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Link href={`/fleet/${vehicle.slug}`}>
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-bg-cream rounded-xl overflow-hidden border-2 border-forest/30 hover:border-forest transition-colors cursor-pointer shadow-md hover:shadow-lg"
      >
        {/* Image placeholder */}
        <div className="aspect-[4/3] bg-gradient-to-br from-forest/10 to-forest/5 relative">
          {/* Pixel-style vehicle silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl opacity-30">
              {vehicle.type === 'military' && '🚙'}
              {vehicle.type === 'project' && '🔧'}
              {vehicle.type === 'classic' && '🚗'}
            </div>
          </div>
          {/* Type badge */}
          <div className={`absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-medium ${typeBadgeColors[vehicle.type]}`}>
            {typeLabels[vehicle.type]}
          </div>
          {/* Status indicator */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${
              vehicle.specs.status === 'running' ? 'bg-green-500' :
              vehicle.specs.status === 'in-progress' ? 'bg-yellow-500' : 'bg-gray-400'
            }`} />
            <span className="text-xs text-text-light capitalize">
              {vehicle.specs.status.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3
            className="font-semibold text-text text-lg mb-1"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            {vehicle.name}
          </h3>
          <p className="text-text-light text-sm line-clamp-2">
            {vehicle.description}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
