'use client';

import React, { useState } from 'react';

export const JdcaIntroSection: React.FC = () => {
  const editorialImages = [
    'https://images.pexels.com/photos/3628912/pexels-photo-3628912.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3643039/pexels-photo-3643039.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/11038234/pexels-photo-11038234.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2821215/pexels-photo-2821215.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % editorialImages.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + editorialImages.length) % editorialImages.length);

  return (
    <section id="intro" className="relative w-full py-24 md:py-32 bg-transparent text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500 mb-4">
              The Heart of Cricket in Jabalpur
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
              Empowering the Next Generation.
            </h3>
            <p className="text-lg md:text-xl text-slate-600 mb-8 font-medium leading-relaxed">
              Jabalpur Division Cricket Association is dedicated to developing and promoting cricket across the Jabalpur Division. We focus on player development, competitive cricket, organized tournaments, and grassroots participation with professional standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div>
                <span className="block text-4xl font-bold text-slate-900 mb-2">1956</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Established</span>
              </div>
              <div>
                <span className="block text-4xl font-bold text-slate-900 mb-2">8</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Districts</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-slate-900 mb-3 mt-2">All Levels</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Player Development</span>
              </div>
            </div>
          </div>
          
          {/* Editorial Image Carousel */}
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-2xl group">
            <img 
              src={editorialImages[currentIndex]} 
              alt="Editorial Cricket Moments" 
              className="w-full h-full object-cover transition-opacity duration-500" 
              key={currentIndex} // forces fade effect when css animations are added, but simple replacement is fine too
            />
            
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
            
            {/* Carousel Arrows */}
            <button 
              onClick={handlePrev} 
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-slate-900 shadow-lg hover:bg-white hover:scale-110"
              aria-label="Previous image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button 
              onClick={handleNext} 
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-slate-900 shadow-lg hover:bg-white hover:scale-110"
              aria-label="Next image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            
            {/* Carousel Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
              {editorialImages.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-white w-6' : 'bg-white/50'}`} 
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
