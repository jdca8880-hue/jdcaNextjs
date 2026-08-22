import React from 'react';

export const VenuesSection: React.FC = () => {
  const venues = [
    { name: 'Wright Town Stadium', location: 'Jabalpur', capacity: 15000 },
    { name: 'Railway Stadium', location: 'Jabalpur', capacity: 12000 },
    { name: 'Katni Sports Complex', location: 'Katni', capacity: 8000 },
    { name: 'Mandla Ground', location: 'Mandla', capacity: 5000 },
  ];

  return (
    <section id="venues" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">Our Grounds</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Venues</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((v, idx) => (
            <div key={idx} className="group bg-transparent p-6 rounded border border-slate-200 hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
              <h4 className="text-lg font-bold text-slate-900 mb-2">{v.name}</h4>
              <p className="text-sm text-slate-600 mb-1">{v.location}</p>
              <p className="text-xs text-slate-500">Capacity: {v.capacity.toLocaleString()} spectators</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
