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
        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {venues.map((v, idx) => (
            <div key={idx} className="group bg-white/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-200/50 hover:border-[#DF301C]/30 hover:bg-white/60 transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col md:flex-row min-h-[400px]">
                <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden relative">
                  {v.imageUrl ? (
                    <img 
                      src={v.imageUrl} 
                      alt={v.name} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                      <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">No Image</span>
                    </div>
                  )}
                </div>
                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center w-full md:w-1/2">
                  <h4 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">{v.name}</h4>
                  <p className="text-lg text-slate-500 font-medium mb-6">{v.location}</p>
                  {v.description && (
                    <p className="text-base text-slate-600 mb-8 leading-relaxed">
                      {v.description}
                    </p>
                  )}
                  {v.capacity && (
                    <div className="mt-auto inline-flex items-center text-sm font-bold text-[#DF301C] bg-[#DF301C]/10 px-6 py-3 rounded-full self-start tracking-wide uppercase">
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
