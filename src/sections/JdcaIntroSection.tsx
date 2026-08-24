"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
    <section id="intro" className="relative w-full py-12 md:py-16 bg-transparent text-slate-900 border-b border-slate-200">
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
              The Heart of Cricket
            </h2>
            <h3 className="text-[6rem] md:text-5xl font-black font-poppins tracking-tight mb-8 leading-tight">
              Building Cricket Across the Jabalpur Region
            </h3>
            
            <div className="space-y-4 text-lg text-slate-600 mb-8 font-medium leading-relaxed">
              <p>Cricket has deep roots in Jabalpur and the wider Mahakoshal region. The city's history as an important military and cantonment centre provided large open spaces where cricket established a strong presence and developed a passionate following.</p>
              <p>The <strong>Jabalpur Divisional Cricket Association (JDCA)</strong> is the divisional cricket body serving the Jabalpur region. The Association was <strong>registered on 10 March 1999</strong> under the Madhya Pradesh Society Registrikaran Adhiniyam, 1973.</p>
              <p>Its cricketing jurisdiction encompasses approximately <strong>58,300 square kilometres</strong> and nine districts of Madhya Pradesh.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div>
                <span className="block text-4xl font-bold text-slate-900 mb-2">1999</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Registered</span>
              </div>
              <div>
                <span className="block text-4xl font-bold text-slate-900 mb-2">9</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Districts</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-slate-900 mb-3 mt-2">58,300</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Sq Km Coverage</span>
              </div>
            </div>

            <div className="mt-10 p-8 bg-white/40 backdrop-blur-md rounded-3xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-5 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#DF301C]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                Our Jurisdiction
              </h4>
              <div className="flex flex-wrap gap-3">
                {['Jabalpur', 'Katni', 'Seoni', 'Chhindwara', 'Balaghat', 'Narsinghpur', 'Mandla', 'Dindori', 'Pandhurna'].map(district => (
                  <span key={district} className="px-4 py-2 bg-white text-slate-800 font-bold rounded-full shadow-sm text-sm border border-slate-200 hover:border-[#DF301C] hover:text-[#DF301C] transition-colors cursor-default">
                    {district}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          {/* Editorial Image Carousel */}
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-2xl group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={editorialImages[currentIndex]}
                alt="Editorial Cricket Moments"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>
            
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
            
            {/* Carousel Arrows */}
            <button 
              onClick={handlePrev} 
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-slate-900 shadow-lg hover:bg-white hover:scale-110 z-10"
              aria-label="Previous image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button 
              onClick={handleNext} 
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-slate-900 shadow-lg hover:bg-white hover:scale-110 z-10"
              aria-label="Next image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            
            {/* Carousel Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
              {editorialImages.map((_, idx) => (
                <button
                  key={idx} 
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[#DF301C] w-6 shadow-[0_0_10px_rgba(223,48,28,0.8)]' : 'bg-white/70 hover:bg-white'}`} 
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
