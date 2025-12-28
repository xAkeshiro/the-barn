'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Footer from '@/components/layout/Footer';

export default function BuildersPage() {
  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-gold/10 to-bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl mb-4"
          >
            👷
          </motion.div>
          <SectionHeader
            title="The Builders"
            subtitle="The dreamers who made it all possible"
            accent="gold"
          />
        </div>
      </section>

      {/* Builder Profiles */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Uncle */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-bg-warm p-6 rounded-2xl border-2 border-gold/30"
            >
              {/* Photo placeholder */}
              <div className="aspect-square bg-gradient-to-br from-gold/10 to-gold/5 rounded-xl mb-6 flex items-center justify-center border-2 border-dashed border-gold/30">
                <div className="text-center">
                  <span className="text-5xl block mb-2">👨‍🔧</span>
                  <p className="text-text-light text-sm">Photo Coming Soon</p>
                </div>
              </div>
              <h3
                className="text-2xl font-bold text-gold mb-2"
                style={{ fontFamily: 'var(--font-fraunces), serif' }}
              >
                The Builder
              </h3>
              <p className="text-text-light leading-relaxed">
                A master of machines and maker of dreams. With hands that can fix anything
                and a mind always working on the next project, he&apos;s transformed a simple
                barn into a workshop of wonders. From military vehicles to custom builds,
                every project tells a story of passion and perseverance.
              </p>
            </motion.div>

            {/* Kayla */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-bg-warm p-6 rounded-2xl border-2 border-gold/30"
            >
              {/* Photo placeholder */}
              <div className="aspect-square bg-gradient-to-br from-gold/10 to-gold/5 rounded-xl mb-6 flex items-center justify-center border-2 border-dashed border-gold/30">
                <div className="text-center">
                  <span className="text-5xl block mb-2">👩‍🎨</span>
                  <p className="text-text-light text-sm">Photo Coming Soon</p>
                </div>
              </div>
              <h3
                className="text-2xl font-bold text-gold mb-2"
                style={{ fontFamily: 'var(--font-fraunces), serif' }}
              >
                Kayla
              </h3>
              <p className="text-text-light leading-relaxed">
                The heart of the home and partner in every adventure. She brings warmth,
                creativity, and balance to the barn life. Together with Miko, she keeps
                the home fires burning while supporting every ambitious project. A true
                dreamer who makes the impossible feel possible.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Their Philosophy */}
      <section className="py-12 px-4 bg-bg-warm">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-4xl mb-4">🔨</div>
            <h2
              className="text-2xl font-bold text-gold mb-6"
              style={{ fontFamily: 'var(--font-fraunces), serif' }}
            >
              Their Philosophy
            </h2>
            <div className="bg-bg-cream p-8 rounded-2xl border-l-4 border-gold">
              <blockquote
                className="text-xl italic text-text mb-4"
                style={{ fontFamily: 'var(--font-fraunces), serif' }}
              >
                &ldquo;Build with your hands, dream with your heart, and never stop creating.&rdquo;
              </blockquote>
              <p className="text-text-light leading-relaxed">
                Life off the grid isn&apos;t about escaping—it&apos;s about embracing. It&apos;s about
                choosing to build your own world, fix what&apos;s broken, and find joy in the
                simple act of making something with your own two hands. The barn isn&apos;t just
                a building; it&apos;s a testament to what&apos;s possible when you&apos;re willing to
                work hard and dream big.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-text text-center mb-8"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            What They Stand For
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: '🔧', value: 'Self-Reliance' },
              { emoji: '💪', value: 'Hard Work' },
              { emoji: '✨', value: 'Creativity' },
              { emoji: '🏠', value: 'Home' },
              { emoji: '🌲', value: 'Nature' },
              { emoji: '🤝', value: 'Community' },
              { emoji: '🐕', value: 'Family' },
              { emoji: '⭐', value: 'Dreams' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="bg-bg-warm p-4 rounded-xl text-center border border-gold/20"
              >
                <span className="text-2xl block mb-2">{item.emoji}</span>
                <p className="text-text font-medium text-sm">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tribute */}
      <section className="py-12 px-4 bg-gold/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="text-4xl mb-4">💛</div>
          <h3
            className="text-xl font-bold text-gold mb-4"
            style={{ fontFamily: 'var(--font-fraunces), serif' }}
          >
            A Tribute
          </h3>
          <p className="text-text-light leading-relaxed">
            This site is a small gift to honor two incredible people who inspire everyone
            around them. Your barn, your fleet, your adventures—they&apos;re all treasures.
            But the greatest treasure is the life you&apos;ve built together.
          </p>
          <p className="text-gold font-medium mt-4">With love, always.</p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
