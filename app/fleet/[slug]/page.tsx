'use client';

import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { getVehicleBySlug } from '@/lib/vehicles';
import VehicleModel from '@/components/fleet/VehicleModel';
import Button from '@/components/ui/Button';
import Footer from '@/components/layout/Footer';

const statusColors = {
  running: 'bg-green-500',
  'in-progress': 'bg-yellow-500',
  planned: 'bg-gray-400',
};

const statusLabels = {
  running: 'Running',
  'in-progress': 'In Progress',
  planned: 'Planned',
};

export default function VehicleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const vehicle = getVehicleBySlug(params.slug as string);

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-text mb-2">Vehicle Not Found</h1>
          <p className="text-text-light mb-4">This vehicle doesn&apos;t exist in our fleet.</p>
          <Button onClick={() => router.push('/fleet')}>Back to Fleet</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Back button */}
      <div className="p-4">
        <Button variant="ghost" onClick={() => router.push('/fleet')}>
          ← Back to Fleet
        </Button>
      </div>

      {/* Vehicle Model Display */}
      <section className="px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <VehicleModel vehicleName={vehicle.name} vehicleType={vehicle.type} />
        </div>
      </section>

      {/* Vehicle Info */}
      <section className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <h1
                className="text-3xl md:text-4xl font-bold text-text"
                style={{ fontFamily: 'var(--font-fraunces), serif' }}
              >
                {vehicle.name}
              </h1>
              <span className={`px-2 py-1 rounded-md text-xs font-medium text-white ${
                vehicle.type === 'military' ? 'bg-forest' :
                vehicle.type === 'project' ? 'bg-wood' : 'bg-gold'
              }`}>
                {vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}
              </span>
            </div>
            <p className="text-text-light text-lg">{vehicle.description}</p>
          </motion.div>

          {/* Specs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-bg-warm p-4 rounded-xl border border-forest/20">
              <div className="text-text-light text-xs mb-1">Status</div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${statusColors[vehicle.specs.status]}`} />
                <span className="font-medium text-text">{statusLabels[vehicle.specs.status]}</span>
              </div>
            </div>
            {vehicle.specs.year && (
              <div className="bg-bg-warm p-4 rounded-xl border border-forest/20">
                <div className="text-text-light text-xs mb-1">Year</div>
                <div className="font-medium text-text">{vehicle.specs.year}</div>
              </div>
            )}
            {vehicle.specs.make && (
              <div className="bg-bg-warm p-4 rounded-xl border border-forest/20">
                <div className="text-text-light text-xs mb-1">Make</div>
                <div className="font-medium text-text">{vehicle.specs.make}</div>
              </div>
            )}
            {vehicle.specs.model && (
              <div className="bg-bg-warm p-4 rounded-xl border border-forest/20">
                <div className="text-text-light text-xs mb-1">Model</div>
                <div className="font-medium text-text">{vehicle.specs.model}</div>
              </div>
            )}
          </motion.div>

          {/* Build Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2
              className="text-2xl font-bold text-forest mb-4"
              style={{ fontFamily: 'var(--font-fraunces), serif' }}
            >
              The Build Story
            </h2>
            <div className="bg-bg-warm p-6 rounded-xl border-l-4 border-forest">
              <p className="text-text leading-relaxed">{vehicle.buildStory}</p>
            </div>
          </motion.div>

          {/* Photo Carousel Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2
              className="text-2xl font-bold text-text mb-4"
              style={{ fontFamily: 'var(--font-fraunces), serif' }}
            >
              Photo Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-bg-warm rounded-lg border-2 border-dashed border-forest/30 flex items-center justify-center"
                >
                  <span className="text-text-light text-sm">Photo {i}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
