import React from 'react';

export const InformationSection: React.FC = () => {
  return (
    <section id="information" className="relative w-full py-24 md:py-32 bg-slate-950 text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">
              Resources & Info
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
              Important Information
            </h3>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Access important documents, rulebooks, and resources for players, coaches, and clubs affiliated with the Jabalpur Division Cricket Association.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {[
              { title: 'Code of Conduct', desc: 'Rules and regulations for players and officials.' },
              { title: 'Registration Process', desc: 'How to register your local club with JDCA.' },
              { title: 'Tournament Guidelines', desc: 'Standard operating procedures for division matches.' }
            ].map((info, idx) => (
              <div key={idx} className="p-6 bg-slate-900 rounded-lg border border-white/10 hover:border-emerald-500/50 transition-colors cursor-pointer">
                <h4 className="text-xl font-bold text-white mb-2">{info.title}</h4>
                <p className="text-slate-400">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
