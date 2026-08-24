"use client";

import React from 'react';
import { AuroraBackground } from '@/components/ui/AuroraBackground';
import { AnimatedButton } from '@/components/ui/AnimatedButton';
import { motion } from 'framer-motion';

export const CtaSection: React.FC = () => {
  return (
    <section id="cta" className="relative w-full overflow-hidden border-t border-slate-200 bg-white">
      <div className="w-full relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="max-w-7xl mx-auto px-6 text-center relative z-10 flex flex-col items-center justify-center py-32"
        >
          <h2 className="text-[8rem] md:text-7xl font-black font-poppins mb-6 tracking-tight text-slate-900">
            The Next Innings <span className="text-[#DF301C]">Starts Here</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
            Join JDCA today – whether as a player, coach, official, or passionate fan – and be part of the future of cricket in Jabalpur.
          </p>
          <AnimatedButton>
            Get Involved
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
};
