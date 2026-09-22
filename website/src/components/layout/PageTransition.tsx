'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
        transition={{
          duration: 0.52,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="w-full relative"
      >
        {/* Luminous Landing Sweep Accent */}
        <motion.div
          key={`sweep-${pathname}`}
          initial={{ scaleX: 0, opacity: 0.8 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#9ec644] to-transparent origin-center pointer-events-none absolute top-0 left-0 z-20"
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
