import React from 'react';

export const InformationSection: React.FC = () => {
  const infoItems = [
    {
      title: 'Code of Conduct',
      desc: 'Rules and regulations for players and officials.',
      icon: (
        <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      bg: 'bg-emerald-50',
      border: 'border-emerald-200 hover:border-emerald-500'
    },
    {
      title: 'Registration Process',
      desc: 'How to register your local club with JDCA.',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      ),
      bg: 'bg-blue-50',
      border: 'border-blue-200 hover:border-blue-500'
    },
    {
      title: 'Tournament Guidelines',
      desc: 'Standard operating procedures for division matches.',
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      ),
      bg: 'bg-orange-50',
      border: 'border-orange-200 hover:border-orange-500'
    }
  ];

  return (
    <section id="information" className="relative w-full py-24 md:py-32 bg-transparent text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
              Resources & Info
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-black font-poppins tracking-tight mb-8">
              Important Information
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Access important documents, rulebooks, and resources for players, coaches, and clubs affiliated with the Jabalpur Division Cricket Association.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {infoItems.map((info, idx) => (
              <div 
                key={idx} 
                className={`group flex items-start gap-6 p-6 md:p-8 ${info.bg} bg-opacity-60 rounded-2xl border ${info.border} transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer relative overflow-hidden`}
              >
                {/* Icon box */}
                <div className={`p-4 rounded-xl shrink-0 bg-white shadow-sm transition-colors duration-300`}>
                  {info.icon}
                </div>
                
                <div className="flex-1 pr-8">
                  <h4 className="text-xl font-bold text-slate-900 mb-2 transition-colors group-hover:text-slate-700">{info.title}</h4>
                  <p className="text-slate-700 font-medium leading-relaxed">{info.desc}</p>
                </div>
                
                {/* Arrow icon */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

