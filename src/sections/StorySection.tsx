import React from 'react';

export const StorySection: React.FC = () => {
  const milestones = [
    { year: '1956', title: 'Founded', description: 'JDCA was established, laying the foundation for cricket in Jabalpur.' },
    { year: '2000', title: 'First District Championship', description: 'Inaugural tournament featuring 8 districts.' },
    { year: '2015', title: 'Women’s Cricket Initiative', description: 'Launch of dedicated women’s cricket programs.' },
    { year: '2023', title: 'Digital Transformation', description: 'Website revamp and introduction of modern analytics.' },
    { year: '2026', title: 'Future Vision', description: 'Roadmap for expanding grassroots and elite pathways.' },
  ];

  return (
    <section id="story" className="w-full py-24 bg-slate-950 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">Our Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">JDCA Story</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {milestones.map((m, idx) => (
            <div key={idx} className="group bg-slate-900 p-6 rounded border border-white/5 hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
              <h4 className="text-2xl font-bold text-emerald-400 mb-2">{m.year}</h4>
              <h5 className="text-xl font-semibold text-white mb-2">{m.title}</h5>
              <p className="text-sm text-slate-400 leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
