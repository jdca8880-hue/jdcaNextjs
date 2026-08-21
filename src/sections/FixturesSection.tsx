import React from 'react';

export const FixturesSection: React.FC = () => {
  const matches = [
    {
      competition: 'JDCA Senior Divisional Trophy',
      date: 'Sat, 14 Nov 2026',
      venue: 'Wright Town Stadium, Jabalpur',
      team1: 'Jabalpur City XI',
      team2: 'Katni District',
      status: 'Upcoming',
      result: 'Starts 09:30 IST'
    },
    {
      competition: 'Under-19 Inter-District',
      date: 'Wed, 11 Nov 2026',
      venue: 'Railway Stadium, Jabalpur',
      team1: 'Mandla District U19',
      team2: 'Seoni District U19',
      status: 'Completed',
      result: 'Mandla won by 4 wickets'
    }
  ];

  return (
    <section id="fixtures" className="w-full py-24 bg-slate-900 border-b border-white/10">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">Match Center</h2>
          <h3 className="text-4xl font-bold text-white tracking-tight">Fixtures & Results</h3>
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <button className="px-6 py-2 rounded-full bg-emerald-600 text-white text-sm font-bold">Upcoming</button>
          <button className="px-6 py-2 rounded-full bg-slate-800 text-slate-300 hover:text-white text-sm font-bold transition-colors">Live</button>
          <button className="px-6 py-2 rounded-full bg-slate-800 text-slate-300 hover:text-white text-sm font-bold transition-colors">Completed</button>
        </div>

        <div className="space-y-4">
          {matches.map((match, idx) => (
            <div key={idx} className="bg-slate-950 border border-white/10 rounded-lg p-6 hover:border-emerald-500/50 transition-colors shadow-xl">
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 pb-4 border-b border-white/5 gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">{match.competition}</span>
                <span className="text-xs text-slate-400 font-medium">{match.date} • {match.venue}</span>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex-1 text-center md:text-right">
                  <h4 className="text-xl font-bold text-white">{match.team1}</h4>
                </div>
                
                <div className="flex flex-col items-center justify-center px-4">
                  <span className="text-sm font-bold text-slate-500 mb-1">VS</span>
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${match.status === 'Upcoming' ? 'bg-blue-900/50 text-blue-400' : 'bg-slate-800 text-slate-400'}`}>
                    {match.status}
                  </span>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-xl font-bold text-white">{match.team2}</h4>
                </div>
              </div>

              <div className="mt-6 text-center">
                <span className="text-sm font-medium text-slate-300">{match.result}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button className="px-6 py-3 rounded bg-white text-slate-950 text-sm font-bold hover:bg-slate-200 transition-colors shadow-xl">
            View Full Match Center
          </button>
        </div>
      </div>
    </section>
  );
};
