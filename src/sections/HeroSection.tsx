'use client';

import React from 'react';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-black text-slate-900">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl space-y-8">
        <h1 className="inline-block text-5xl md:text-8xl font-bold tracking-tighter bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Engineering in Motion.
        </h1>
        <p className="text-lg md:text-2xl text-neutral-400 max-w-2xl mx-auto font-light">
          Scroll-driven interactive sequence architecture ready for high-fidelity animations.
        </p>
        <div className="mt-8 flex justify-center">
            <AnimatedButton onClick={() => {
                const element = document.getElementById('tournaments');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
            }}>
                Explore Tournaments
            </AnimatedButton>
        </div>
      </div>

      <div className="absolute bottom-10 flex flex-col items-center space-y-2 opacity-60">
        <span className="text-xs tracking-widest uppercase text-neutral-400">Scroll Down</span>
        <div className="w-5 h-8 border-2 border-slate-400 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-slate-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
