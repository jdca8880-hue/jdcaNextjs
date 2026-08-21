import React from 'react';

export const OfficialsSection: React.FC = () => {
  const officials = [
    { name: 'John Doe', designation: 'President', role: 'Oversight' },
    { name: 'Jane Smith', designation: 'Secretary', role: 'Administration' },
    { name: 'Rahul Kumar', designation: 'Match Official', role: 'Umpire' },
    { name: 'Anita Patel', designation: 'Coach', role: 'Player Development' },
  ];

  return (
    <section id="officials" className="w-full py-24 bg-slate-900 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">The People Behind the Game</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Officials</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {officials.map((off, idx) => (
            <div key={idx} className="group bg-slate-950 p-6 rounded border border-white/5 hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-xs uppercase text-slate-400">Photo</span>
                </div>
                <h4 className="text-lg font-bold text-white">{off.name}</h4>
                <p className="text-sm text-slate-400">{off.designation}</p>
                <p className="text-xs text-slate-500">{off.role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button className="px-6 py-3 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-colors shadow-xl">
            View All Officials
          </button>
        </div>
      </div>
    </section>
  );
};
