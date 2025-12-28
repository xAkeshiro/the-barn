'use client';

import { motion } from 'framer-motion';
import { vehicles } from '@/lib/vehicles';
import VehicleCard from '@/components/fleet/VehicleCard';
import SectionHeader from '@/components/ui/SectionHeader';
import Footer from '@/components/layout/Footer';

export default function FleetPage() {
  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-forest/10 to-bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl mb-4"
          >
            🚗
          </motion.div>
          <SectionHeader
            title="The Fleet"
            subtitle="Every vehicle has a story. These are ours."
            accent="forest"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 px-4 bg-bg-warm">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-4"
            >
              <div className="text-3xl font-bold text-forest">{vehicles.filter(v => v.type === 'military').length}</div>
              <div className="text-text-light text-sm">Military</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-4"
            >
              <div className="text-3xl font-bold text-wood">{vehicles.filter(v => v.type === 'project').length}</div>
              <div className="text-text-light text-sm">Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-4"
            >
              <div className="text-3xl font-bold text-gold">{vehicles.filter(v => v.type === 'classic').length}</div>
              <div className="text-text-light text-sm">Classics</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vehicle Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {vehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <VehicleCard vehicle={vehicle} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Add more section */}
      <section className="py-12 px-4 bg-bg-warm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto text-center"
        >
          <div className="text-4xl mb-4">🔧</div>
          <h3
            className="text-xl font-bold text-text mb-2"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            More Coming Soon
          </h3>
          <p className="text-text-light text-sm">
            The collection is always growing. Check back for new additions and project updates.
          </p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
