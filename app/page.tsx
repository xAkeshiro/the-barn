'use client';

import { motion } from 'framer-motion';
import HeroDiorama from '@/components/home/HeroDiorama';
import QuickNav from '@/components/home/QuickNav';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-12">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky/10 via-bg-cream to-bg-warm pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-barn-red mb-4 animate-float"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            The Barn
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-text-light max-w-lg mx-auto"
          >
            A treasure room for builders & dreamers
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm text-text-light/60 mt-2"
          >
            Olalla, Washington
          </motion.p>
        </div>

        {/* Diorama */}
        <div className="relative z-10 w-full max-w-4xl px-4 mb-12">
          <HeroDiorama />
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1, y: { duration: 2, repeat: Infinity } }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-wood rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-wood rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Quick Navigation */}
      <section className="py-16 px-4 bg-bg-warm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-text mb-3"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            Explore the Treasures
          </h2>
          <p className="text-text-light">Each corner holds a story</p>
        </motion.div>
        <QuickNav />
      </section>

      {/* Welcome message */}
      <section className="py-16 px-4 bg-bg-cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="text-4xl mb-4">🏚️</div>
          <h2
            className="text-2xl md:text-3xl font-bold text-barn-red mb-4"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            Welcome to Our World
          </h2>
          <p className="text-text-light leading-relaxed mb-6">
            Nestled in the Pacific Northwest, this renovated red barn is more than just a home—it&apos;s
            a sanctuary for creativity, a workshop for dreams, and a testament to the spirit of
            those who build with their hands and hearts.
          </p>
          <p className="text-text-light leading-relaxed">
            From the journey across state lines with a convoy of beloved vehicles, to the daily
            adventures with Miko the dog, every corner of this place tells a story of passion,
            perseverance, and the joy of creating something beautiful from nothing.
          </p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
