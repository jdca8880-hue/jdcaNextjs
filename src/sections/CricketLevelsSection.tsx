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
    <section id="cricket" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
            Our Structure
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Cricket at Every Level
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level, idx) => (
            <div 
              key={idx} 
              className="group relative rounded-lg p-[3px] bg-gradient-to-br from-[#cc5500] via-slate-300 to-[#0f6015] transition-all duration-300 shadow-xl overflow-hidden hover:scale-105"
            >
              <div className="w-full h-full bg-[#FBE8CE] p-8 rounded-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#DF301C]/5 rounded-bl-full -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150" />
                <h4 className="text-xl font-bold text-slate-900 mb-4 relative z-10">{level.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium relative z-10">
                  {level.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
