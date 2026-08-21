import React from 'react';

export const JdcaIntroSection: React.FC = () => {
  return (
    <section id="intro" className="relative w-full py-24 md:py-32 bg-slate-950 text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">
              The Heart of Cricket in Jabalpur
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
              Empowering the Next Generation.
            </h3>
            <p className="text-lg md:text-xl text-slate-400 mb-8 font-medium leading-relaxed">
              Jabalpur Division Cricket Association is dedicated to developing and promoting cricket across the Jabalpur Division. We focus on player development, competitive cricket, organized tournaments, and grassroots participation with professional standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <span className="block text-4xl font-bold text-white mb-2">1956</span>
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">Established</span>
              </div>
              <div>
                <span className="block text-4xl font-bold text-white mb-2">8</span>
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">Districts</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white mb-3 mt-2">All Levels</span>
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">Player Development</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-slate-900 rounded-lg overflow-hidden border border-white/10 shadow-2xl">
            {/* Placeholder for editorial cricket image */}
            <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply" />
            <div className="absolute inset-0 flex items-center justify-center opacity-50">
              <span className="text-sm font-mono tracking-widest text-slate-500 uppercase">Editorial Image</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
