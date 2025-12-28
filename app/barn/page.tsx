'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Footer from '@/components/layout/Footer';

type Floor = 'workshop' | 'living';

export default function BarnPage() {
  const [activeFloor, setActiveFloor] = useState<Floor>('workshop');

  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-barn-red/10 to-bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl mb-4"
          >
            🏚️
          </motion.div>
          <SectionHeader
            title="The Barn"
            subtitle="Where dreams are built and life is lived"
            accent="red"
          />
        </div>
      </section>

      {/* Floor Toggle */}
      <section className="py-8 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex bg-bg-warm rounded-xl p-1.5 border-2 border-wood/30">
            {(['workshop', 'living'] as Floor[]).map((floor) => (
              <button
                key={floor}
                onClick={() => setActiveFloor(floor)}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  activeFloor === floor
                    ? 'bg-barn-red text-white shadow-md'
                    : 'text-text-light hover:text-text'
                }`}
              >
                {floor === 'workshop' ? '🔧 Workshop' : '🏠 Living Quarters'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Floor Content */}
      <section className="py-8 px-4">
        <AnimatePresence mode="wait">
          {activeFloor === 'workshop' ? (
            <motion.div
              key="workshop"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Workshop description */}
                <div className="space-y-6">
                  <h3
                    className="text-2xl font-bold text-barn-red"
                    style={{ fontFamily: 'var(--font-fraunces), serif' }}
                  >
                    The Workshop
                  </h3>
                  <p className="text-text-light leading-relaxed">
                    The ground floor is where the magic happens. Tools line the walls,
                    projects sit in various stages of completion, and the smell of sawdust
                    and motor oil fills the air.
                  </p>
                  <ul className="space-y-3">
                    {['Full vehicle lift', 'Welding station', 'Woodworking bench', 'Parts storage'].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-text">
                        <span className="w-2 h-2 bg-barn-red rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Photo placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-barn-red/10 to-wood/10 rounded-xl border-4 border-barn-red/30 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-4xl block mb-2">🔧</span>
                    <p className="text-text-light text-sm">Workshop Photos Coming Soon</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="living"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Living description */}
                <div className="space-y-6">
                  <h3
                    className="text-2xl font-bold text-wood"
                    style={{ fontFamily: 'var(--font-fraunces), serif' }}
                  >
                    Living Quarters
                  </h3>
                  <p className="text-text-light leading-relaxed">
                    Upstairs, the barn transforms into a cozy living space. Exposed beams,
                    warm wood tones, and windows that let in the Pacific Northwest light
                    create the perfect retreat.
                  </p>
                  <ul className="space-y-3">
                    {['Open-concept kitchen', 'Loft bedroom', 'Reading nook', 'Miko\'s favorite spots'].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-text">
                        <span className="w-2 h-2 bg-wood rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Photo placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-wood/10 to-gold/10 rounded-xl border-4 border-wood/30 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-4xl block mb-2">🏠</span>
                    <p className="text-text-light text-sm">Living Space Photos Coming Soon</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Gallery placeholder */}
      <section className="py-16 px-4 bg-bg-warm">
        <div className="max-w-4xl mx-auto">
          <h3
            className="text-2xl font-bold text-text text-center mb-8"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            Photo Gallery
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="aspect-square bg-bg-cream rounded-lg border-2 border-dashed border-wood/30 flex items-center justify-center"
              >
                <span className="text-text-light text-sm">Photo {i}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
