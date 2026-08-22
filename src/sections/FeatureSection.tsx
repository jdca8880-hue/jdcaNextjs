'use client';

import React from 'react';

export const FeatureSection: React.FC = () => {
  return (
    <section id="features" className="py-32 px-6 bg-neutral-950 text-slate-900 border-t border-neutral-900">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Designed for Precision.
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            GSAP ScrollTrigger and Lenis smooth scrolling synced at 60 FPS for desktop and mobile devices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 font-mono text-xl">
              01
            </div>
            <h3 className="text-xl font-semibold">Frame Scrubbing</h3>
            <p className="text-sm text-neutral-400">
              Hardware-accelerated canvas canvas/image sequence rendering.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 font-mono text-xl">
              02
            </div>
            <h3 className="text-xl font-semibold">Inertial Smooth Scroll</h3>
            <p className="text-sm text-neutral-400">
              Lenis normalized momentum calculation for effortless scroll control.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-[#DF301C] font-mono text-xl">
              03
            </div>
            <h3 className="text-xl font-semibold">Production Architecture</h3>
            <p className="text-sm text-neutral-400">
              Clean TypeScript modular foundation ready for custom animations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
