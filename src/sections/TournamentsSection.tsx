import React from 'react';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

export const TournamentsSection: React.FC = () => {
  const tournaments = [
    {
      name: 'Inter-District Cricket',
      description: 'Inter-district competitions bring together representative teams from across the division. Categories include Senior Men, Boys\' Age-Group, Senior Women, and Girls\' Age-Group.',
      tag: 'Representative'
    },
    {
      name: 'N. M. Patel Cricket Tournament',
      description: 'An inter-club \'A\' Grade multi-day cricket competition associated with the Jabalpur Division.',
      tag: 'Multi-Day'
    },
    {
      name: 'Late Raju Dubey T20',
      description: 'A T20 tournament conducted within the Jabalpur divisional cricket structure.',
      tag: 'T20'
    },
    {
      name: 'Jabalpur Premier League',
      description: 'A local league providing another competitive platform for cricket in the region.',
      tag: 'League'
    },
    {
      name: 'Inter Block Cricket Tournament',
      description: 'A competition designed to expand participation and competitive opportunities across different parts of the division.',
      tag: 'Development'
    },
    {
      name: 'C. L. Bhati T20 Tournament',
      description: 'A T20 competition forming part of the cricketing calendar associated with the Jabalpur Division.',
      tag: 'T20'
    },
  ];

  return (
    <section id="tournaments" className="w-full py-24 md:py-32 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
            Where Competition Builds Champions
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Cricket Across the Division
          </h3>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            JDCA has conducted a variety of inter-district, club and T20 competitions designed to provide regular competitive opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tournaments.map((t, idx) => (
            <div 
              key={idx} 
              className="group bg-white border border-slate-200 p-8 rounded-3xl hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 group-hover:bg-orange-50 group-hover:border-orange-200 transition-colors">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-orange-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full group-hover:text-orange-500 group-hover:bg-orange-50 transition-colors">
                  {t.tag}
                </span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                {t.name}
              </h4>
              <p className="text-sm text-slate-500 font-medium leading-relaxed flex-1">
                {t.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <AnimatedButton>
            Explore All Tournaments
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
};
