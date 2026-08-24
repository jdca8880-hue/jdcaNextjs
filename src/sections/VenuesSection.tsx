import React from 'react';

interface Venue {
  _id?: string;
  name: string;
  capacity?: string;
  location?: string;
  description?: string;
  imageUrl?: string;
}

interface VenuesSectionProps {
  venues?: Venue[];
}

export const VenuesSection: React.FC<VenuesSectionProps> = ({ venues = [] }) => {

  return (
    <section id="venues" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">Our Grounds</h2>
          <h3 className="text-[6rem] md:text-5xl font-bold font-poppins text-slate-900 tracking-tight">Venues</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((v, idx) => (
            <div key={idx} className="group bg-white/40 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-200/50 hover:border-emerald-500/50 hover:bg-white/60 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col">
                <div className="w-full h-48 overflow-hidden relative">
                  {v.imageUrl ? (
                    <img 
                      src={v.imageUrl} 
                      alt={v.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                      <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">No Image</span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{v.name}</h4>
                  <p className="text-sm text-slate-600 mb-4">{v.location}</p>
                  {v.capacity && (
                    <div className="mt-auto inline-flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full self-start">
                      Capacity: {v.capacity.toLocaleString()}
                    </div>
                  )}
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
