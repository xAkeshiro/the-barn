'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface QuickNavItem {
  href: string;
  label: string;
  description: string;
  icon: string;
  color: string;
}

const items: QuickNavItem[] = [
  {
    href: '/barn',
    label: 'The Barn',
    description: 'Workshop & Living Quarters',
    icon: '🏚️',
    color: 'bg-barn-red/10 hover:bg-barn-red/20 border-barn-red',
  },
  {
    href: '/fleet',
    label: 'The Fleet',
    description: 'Vehicles & Projects',
    icon: '🚗',
    color: 'bg-forest/10 hover:bg-forest/20 border-forest',
  },
  {
    href: '/journey',
    label: 'The Journey',
    description: 'Idaho to Washington',
    icon: '🗺️',
    color: 'bg-sky/20 hover:bg-sky/30 border-sky',
  },
  {
    href: '/miko',
    label: 'Miko',
    description: 'The Best Dog',
    icon: '🐕',
    color: 'bg-wood/10 hover:bg-wood/20 border-wood',
  },
  {
    href: '/builders',
    label: 'The Builders',
    description: 'Meet the Dreamers',
    icon: '👷',
    color: 'bg-gold/10 hover:bg-gold/20 border-gold',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function QuickNav() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto px-4"
    >
      {items.map((item) => (
        <motion.div key={item.href} variants={itemVariants}>
          <Link href={item.href}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl border-2 ${item.color} transition-colors cursor-pointer text-center`}
            >
              <span className="text-3xl block mb-2">{item.icon}</span>
              <h3
                className="font-semibold text-text text-sm mb-1"
                style={{ fontFamily: 'var(--font-fraunces), serif' }}
              >
                {item.label}
              </h3>
              <p className="text-text-light text-xs">{item.description}</p>
            </motion.div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
