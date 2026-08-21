import React from 'react';

export const GallerySection: React.FC = () => {
  return (
    <section id="gallery" className="relative w-full py-24 md:py-32 bg-slate-950 text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">
            Visual Journey
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
            JDCA Gallery
          </h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="relative aspect-square bg-slate-900 rounded-lg overflow-hidden border border-white/10 group cursor-pointer">
              <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
              <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <span className="text-sm font-mono tracking-widest text-slate-500 uppercase">Gallery Image {item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
