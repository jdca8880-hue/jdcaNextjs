import React from 'react';

export const CtaSection: React.FC = () => {
  return (
    <section id="cta" className="w-full py-24 bg-transparent text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">The Next Innings Starts Here</h2>
        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Join JDCA today – whether as a player, coach, official, or passionate fan – and be part of the future of cricket in Jabalpur.
        </p>
        <button className="px-8 py-3 rounded bg-emerald-600 text-slate-900 font-bold hover:bg-emerald-500 transition-colors shadow-lg">
          Get Involved
        </button>
      </div>
    </section>
  );
};
