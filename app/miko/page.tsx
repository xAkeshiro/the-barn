'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Footer from '@/components/layout/Footer';

const funFacts = [
  { emoji: '🐕', fact: 'Black coat with a beautiful white mane' },
  { emoji: '🏃', fact: 'Loves exploring the property' },
  { emoji: '🚗', fact: 'Official co-pilot on all road trips' },
  { emoji: '🛋️', fact: 'Professional couch warmer' },
  { emoji: '🌲', fact: 'Pacific Northwest adventure dog' },
  { emoji: '❤️', fact: 'The heart and soul of the barn' },
];

export default function MikoPage() {
  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-wood/10 to-bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-6xl mb-4"
          >
            🐕
          </motion.div>
          <SectionHeader
            title="Miko"
            subtitle="The best dog in the Pacific Northwest"
            accent="wood"
          />
        </div>
      </section>

      {/* Hero Photo Placeholder */}
      <section className="py-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="aspect-[4/3] bg-gradient-to-br from-wood/10 to-wood-light/10 rounded-2xl border-4 border-wood flex items-center justify-center">
            <div className="text-center">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl block mb-4"
              >
                🐕
              </motion.span>
              <p className="text-text-light">Hero Photo Coming Soon</p>
              <p className="text-wood text-sm mt-1">Black with white mane</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About Miko */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2
              className="text-2xl font-bold text-wood mb-4"
              style={{ fontFamily: 'var(--font-fraunces), serif' }}
            >
              About Miko
            </h2>
            <p className="text-text-light leading-relaxed">
              Miko is more than just a pet—she&apos;s family. With her striking black coat and
              distinctive white mane, she&apos;s as beautiful as she is loyal. From the move from
              Idaho to settling into the barn, Miko has been there every step of the way,
              bringing joy and warmth to everyone she meets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-12 px-4 bg-bg-warm">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-text text-center mb-8"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            Fun Facts
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {funFacts.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-bg-cream p-4 rounded-xl border-2 border-wood/30 text-center"
              >
                <span className="text-2xl block mb-2">{item.emoji}</span>
                <p className="text-text text-sm">{item.fact}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid Placeholder */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-text text-center mb-8"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            Photo Gallery
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="aspect-square bg-bg-warm rounded-xl border-2 border-dashed border-wood/30 flex items-center justify-center"
              >
                <div className="text-center">
                  <span className="text-2xl block mb-1">📷</span>
                  <span className="text-text-light text-xs">Photo {i}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Miko Quote */}
      <section className="py-12 px-4 bg-wood/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="text-4xl mb-4">💕</div>
          <blockquote
            className="text-xl italic text-text mb-4"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            &ldquo;A house is not a home without a dog.&rdquo;
          </blockquote>
          <p className="text-text-light text-sm">And Miko makes this barn a home.</p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
