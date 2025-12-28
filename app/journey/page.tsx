'use client';

import { motion } from 'framer-motion';
import { journeyStops } from '@/lib/journey';
import MapDisplay from '@/components/journey/MapDisplay';
import JourneyPin from '@/components/journey/JourneyPin';
import SectionHeader from '@/components/ui/SectionHeader';
import Footer from '@/components/layout/Footer';

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-sky/20 to-bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl mb-4"
          >
            🗺️
          </motion.div>
          <SectionHeader
            title="The Journey"
            subtitle="From Idaho to the shores of Puget Sound"
            accent="sky"
          />
        </div>
      </section>

      {/* Map Display */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <MapDisplay />
        </div>
      </section>

      {/* Journey Stats */}
      <section className="py-8 px-4 bg-bg-warm">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-4"
            >
              <div className="text-3xl font-bold text-sky">400+</div>
              <div className="text-text-light text-sm">Miles Traveled</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-4"
            >
              <div className="text-3xl font-bold text-forest">{journeyStops.length}</div>
              <div className="text-text-light text-sm">Stops Along the Way</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-4"
            >
              <div className="text-3xl font-bold text-barn-red">1</div>
              <div className="text-text-light text-sm">New Home</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-text text-center mb-8"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            The Route
          </motion.h2>
          <div className="space-y-2">
            {journeyStops.map((stop, index) => (
              <JourneyPin
                key={stop.id}
                stop={stop}
                index={index}
                isLast={index === journeyStops.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Story section */}
      <section className="py-12 px-4 bg-bg-warm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="text-4xl mb-4">🚛</div>
          <h3
            className="text-xl font-bold text-text mb-4"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            A Convoy of Dreams
          </h3>
          <p className="text-text-light leading-relaxed">
            The journey from Idaho to Washington wasn&apos;t just a move—it was an adventure.
            A convoy of vehicles, each with its own story, made the trek across mountains
            and valleys to find their new home. The road was long, but every mile brought
            us closer to the barn that would become our treasure room.
          </p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
