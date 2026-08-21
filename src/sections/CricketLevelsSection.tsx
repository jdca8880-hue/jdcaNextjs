import React from 'react';

export const CricketLevelsSection: React.FC = () => {
  const levels = [
    {
      title: 'Junior Cricket',
      description: 'Developing young players and creating a strong foundation for the future of Jabalpur cricket.',
    },
    {
      title: 'Senior Cricket',
      description: 'Competitive cricket for established and emerging players pushing for higher honors.',
    },
    {
      title: 'Women\'s Cricket',
      description: 'Supporting participation, development, and excellence in women\'s cricket.',
    },
    {
      title: 'Grassroots',
      description: 'Creating opportunities for players from all backgrounds to discover and develop their game.',
    },
  ];

  return (
    <section id="cricket" className="w-full py-24 bg-slate-900 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">
            Our Structure
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Cricket at Every Level
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level, idx) => (
            <div 
              key={idx} 
              className="group relative bg-slate-950 p-8 rounded border border-white/5 hover:border-emerald-500/50 transition-all duration-300 shadow-xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150" />
              <h4 className="text-xl font-bold text-white mb-4 relative z-10">{level.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed font-medium relative z-10">
                {level.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
