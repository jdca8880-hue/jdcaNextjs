'use client';

import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-black text-slate-900">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl space-y-6">
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
          Engineering in Motion.
        </h1>
        <p className="text-lg md:text-2xl text-neutral-400 max-w-2xl mx-auto font-light">
          Scroll-driven interactive sequence architecture ready for high-fidelity animations.
        </p>
      </div>

      <div className="absolute bottom-10 flex flex-col items-center space-y-2 opacity-60">
        <span className="text-xs tracking-widest uppercase text-neutral-400">Scroll to Explore</span>
        <div className="w-5 h-8 border-2 border-slate-200 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
