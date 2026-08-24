import React from 'react';
import { motion } from 'framer-motion';

export const CricketLevelsSection: React.FC = () => {
  const levels = [
    {
      title: 'Junior Cricket',
      description: 'Foundational age-group tournaments designed for progressive development.',
      details: [
        { name: "Boys' Under-13", desc: "An early competitive platform where young players begin experiencing structured inter-district cricket." },
        { name: "Boys' Under-15", desc: "A crucial development stage that allows promising young cricketers to test their skills in competitive matches." },
        { name: "Boys' Under-18", desc: "A higher age-group competition designed to help developing cricketers gain valuable match experience." },
        { name: "Emerging", desc: "Competitions at higher age-group levels provide an important bridge between junior and senior cricket." },
      ]
    },
    {
      title: 'Senior Men\'s Cricket',
      description: 'The pinnacle of divisional competition.',
      details: [
        { name: "Inter-District", desc: "Senior men's cricket represents the highest level of inter-district men's competition within the divisional structure." },
        { name: "Representation", desc: "Players representing their districts have the opportunity to compete against leading cricketers from across the region." }
      ]
    },
    {
      title: 'Girls\' & Women\'s Cricket',
      description: 'Supporting participation and excellence across all ages.',
      details: [
        { name: "Structured Platform", desc: "Women's cricket forms an important part of the competitive structure." },
        { name: "Opportunities", desc: "Competitions have included age-group girls' cricket as well as senior women's cricket, providing female cricketers with opportunities to compete and progress." }
      ]
    },
  ];

  return (
    <section id="cricket-levels" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
            A Pathway for Every Cricketer
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            From Young Talent to Senior Cricket
          </h3>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Competitive cricket within the Jabalpur Division spans multiple age groups and categories, creating opportunities for players to progress through organized cricket.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {levels.map((level, idx) => (
            <div 
              key={idx} 
              className="group relative rounded-3xl bg-white border border-slate-200 p-8 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-emerald-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-[2]" />
              
              <div className="relative z-10 flex-1">
                <h4 className="text-2xl font-black text-slate-900 mb-2">{level.title}</h4>
                <p className="text-sm text-slate-500 font-medium mb-8 pb-4 border-b border-slate-100">
                  {level.description}
                </p>

                <div className="space-y-6">
                  {level.details.map((detail, dIdx) => (
                    <div key={dIdx} className="group/item">
                      <h5 className="text-sm font-bold text-slate-800 mb-1 group-hover/item:text-orange-600 transition-colors">
                        {detail.name}
                      </h5>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">
                        {detail.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
