import React from 'react';

export const PlayersSection: React.FC = () => {
  const players = [
    { name: 'Player One', role: 'Batter', style: 'Right-hand bat', district: 'Jabalpur', team: 'Jabalpur City', gender: 'Men' },
    { name: 'Player Two', role: 'Bowler', style: 'Left-arm fast', district: 'Katni', team: 'Katni District', gender: 'Men' },
    { name: 'Player Three', role: 'All-Rounder', style: 'Right-hand bat, Right-arm offspin', district: 'Mandla', team: 'Mandla District', gender: 'Women' },
    { name: 'Player Four', role: 'Wicketkeeper', style: 'Left-hand bat', district: 'Seoni', team: 'Seoni District', gender: 'Women' },
  ];

  return (
    <section id="players" className="w-full py-24 bg-slate-950 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">The Players</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Featured Players</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {players.map((p, idx) => (
            <div key={idx} className="group bg-slate-900 p-6 rounded border border-white/5 hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-xs uppercase text-slate-400">Photo</span>
                </div>
                <h4 className="text-lg font-bold text-white">{p.name}</h4>
                <p className="text-sm text-slate-400">{p.role} • {p.style}</p>
                <p className="text-xs text-slate-500">{p.district} • {p.team}</p>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${p.gender === 'Men' ? 'bg-blue-900 text-blue-400' : 'bg-pink-900 text-pink-400'}`}>{p.gender}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-6 py-3 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-colors shadow-xl">
            View Player Directory
          </button>
        </div>
      </div>
    </section>
  );
};
