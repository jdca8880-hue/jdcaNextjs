import React from 'react';

export const TournamentsSection: React.FC = () => {
  const tournaments = [
    { name: 'JDCA Senior Divisional Trophy', category: 'Senior Cricket', season: '2026/27', teams: 16, status: 'Upcoming' },
    { name: 'District Championship Cup', category: 'District Cricket', season: '2026', teams: 8, status: 'In Progress' },
    { name: 'Under-19 Inter-District', category: 'Junior Cricket', season: '2026', teams: 8, status: 'Completed' },
    { name: 'JDCA Women\'s Challenger', category: 'Women\'s Cricket', season: '2026/27', teams: 6, status: 'Registrations Open' },
  ];

  return (
    <section id="tournaments" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
              Tournaments
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Compete. Perform. Progress.
            </h3>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="px-6 py-2.5 rounded bg-white/5 border border-slate-200 text-slate-900 text-sm font-bold hover:bg-white/10 transition-colors">
              View All Tournaments
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-widest text-slate-500">
                <th className="pb-4 font-semibold pl-4">Tournament Name</th>
                <th className="pb-4 font-semibold">Category</th>
                <th className="pb-4 font-semibold">Season</th>
                <th className="pb-4 font-semibold">Teams</th>
                <th className="pb-4 font-semibold pr-4">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600">
              {tournaments.map((t, idx) => (
                <tr key={idx} className="border-b border-slate-200 hover:bg-white/[0.02] transition-colors group cursor-pointer">
                  <td className="py-6 pl-4 font-bold text-slate-900 group-hover:text-[#DF301C] transition-colors">{t.name}</td>
                  <td className="py-6">{t.category}</td>
                  <td className="py-6">{t.season}</td>
                  <td className="py-6">{t.teams}</td>
                  <td className="py-6 pr-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      t.status === 'Completed' ? 'bg-slate-200 text-slate-600' :
                      t.status === 'In Progress' ? 'bg-emerald-900/50 text-[#DF301C] border border-emerald-500/30' :
                      'bg-blue-900/50 text-blue-400 border border-blue-500/30'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
