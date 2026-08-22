'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';

export const OfficialsSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(2); // Start near the middle
  
  const officials = [
    { name: 'John Doe', designation: 'President', role: 'Oversight', image: 'https://images.pexels.com/photos/1553572/pexels-photo-1553572.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Jane Smith', designation: 'Secretary', role: 'Administration', image: 'https://images.pexels.com/photos/1841320/pexels-photo-1841320.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Rahul Kumar', designation: 'Match Official', role: 'Umpire', image: 'https://images.pexels.com/photos/3382431/pexels-photo-3382431.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Anita Patel', designation: 'Coach', role: 'Player Development', image: 'https://images.pexels.com/photos/1481191/pexels-photo-1481191.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Michael Chen', designation: 'Treasurer', role: 'Finance', image: 'https://images.pexels.com/photos/1633512/pexels-photo-1633512.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];

  useGSAPContext(() => {
    gsap.from('.officials-header', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      },
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }, containerRef);

  return (
    <section 
      ref={containerRef} 
      id="officials" 
      className="w-full py-24 md:py-32 border-b border-white/10 overflow-hidden relative bg-transparent"
    >
      {/* Local Grass Stadium Background for this section */}
      <div
        className="absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: 'url("https://images.pexels.com/photos/3643039/pexels-photo-3643039.jpeg?auto=compress&cs=tinysrgb&w=2000")' }}
      >
        <div className="absolute inset-0 bg-green-950/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
      </div>

      <div className="absolute inset-0 bg-black/20 backdrop-blur-md z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col h-[700px]">
        <div className="officials-header mb-16 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4 drop-shadow-sm">The People Behind the Game</h2>
          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tight">JDCA Management</h3>
        </div>

        {/* Carousel Container */}
        <div className="relative flex-1 w-full flex items-center justify-center perspective-[1500px]">
          {officials.map((off, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            
            // Calculate Coverflow properties
            const isActive = offset === 0;
            const zIndex = 50 - absOffset;
            const rotateY = offset * -25; // Angle side cards inward
            const translateX = offset * 220; // Spread out horizontally
            const translateZ = absOffset * -150; // Push side cards back
            const scale = isActive ? 1 : 0.85;
            const opacity = isActive ? 1 : 0.6;

            return (
              <div 
                key={idx} 
                onClick={() => setActiveIndex(idx)}
                className={`absolute w-full max-w-[320px] bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl border border-white/20 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center space-y-4 group ${isActive ? 'cursor-default' : 'cursor-pointer hover:border-green-400'}`}
                style={{
                  zIndex,
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
                
                <div className="relative z-10 w-32 h-32 bg-black/50 rounded-full flex items-center justify-center border-4 border-white/30 shadow-xl group-hover:border-green-400 transition-colors overflow-hidden">
                  <img src={off.image} alt={off.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" draggable="false" />
                </div>
                
                <h4 className="text-2xl font-black text-white text-center mt-6">{off.name}</h4>
                <div className="w-12 h-1 bg-green-500/50 rounded-full group-hover:w-20 group-hover:bg-green-400 transition-all duration-500" />
                <p className="text-sm font-bold text-[#DF301C] uppercase tracking-widest text-center">{off.designation}</p>
                <p className="text-xs font-medium text-slate-300 text-center uppercase tracking-wider">{off.role}</p>
              </div>
            );
          })}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-4 mt-8 relative z-50">
          {officials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${activeIndex === idx ? 'bg-green-500 scale-150 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>

        <div className="mt-12 text-center officials-header relative z-10">
          <button className="px-10 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-black tracking-widest uppercase hover:bg-green-500 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            View Full Management
          </button>
        </div>
      </div>
    </section>
  );
};
