'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-bg-warm border-t-2 border-wood-light py-8 px-4 mb-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div
          className="text-2xl font-bold text-barn-red mb-2"
          style={{ fontFamily: 'var(--font-fraunces), serif' }}
        >
          The Barn
        </div>
        <p className="text-text-light text-sm mb-4">
          A treasure room for builders & dreamers
        </p>
        <div className="flex justify-center gap-4 text-xs text-text-light">
          <span>Olalla, Washington</span>
          <span className="text-wood">|</span>
          <span>Est. 2024</span>
        </div>
        <p className="text-xs text-text-light mt-4 opacity-60">
          Made with love for the builders
        </p>
      </div>
    </motion.footer>
  );
}
