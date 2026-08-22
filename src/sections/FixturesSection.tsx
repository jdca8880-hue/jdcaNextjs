'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';

export const FixturesSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  
  const matches = [
    {
      competition: 'JDCA Senior Divisional Trophy',
      date: 'Sat, 14 Nov 2026',
      venue: 'Wright Town Stadium',
      team1: 'Jabalpur City XI',
      team2: 'Katni District',
      status: 'Upcoming',
      result: 'Starts 09:30 IST'
    },
    {
      competition: 'Women’s T20 League',
      date: 'Fri, 20 Nov 2026',
      venue: 'Wright Town Stadium',
      team1: 'Jabalpur Queens',
      team2: 'Narsinghpur Royals',
      status: 'Live',
      result: 'Jabalpur needs 42 runs in 30 balls'
    },
    {
      competition: 'Under-19 Inter-District',
      date: 'Wed, 11 Nov 2026',
      venue: 'Railway Stadium',
      team1: 'Mandla District U19',
      team2: 'Seoni District U19',
      status: 'Completed',
      result: 'Mandla won by 4 wickets'
    },
    {
      competition: 'Corporate League Cup',
      date: 'Sun, 01 Dec 2026',
      venue: 'Wright Town Stadium',
      team1: 'Tech Titans',
      team2: 'Finance Kings',
      status: 'Upcoming',
      result: 'Finals Match'
    }
  ];

  useGSAPContext(() => {
    gsap.from('.fixture-header', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }, containerRef);

  return (
    <section 
      ref={containerRef} 
      id="fixtures" 
      className="w-full py-24 md:py-32 overflow-hidden relative bg-transparent"
    >
      {/* Local Grass Stadium Background for this section */}
      <div
        className="absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-green-950/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
      </div>

      {/* Glassmorphism backing */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col h-[750px]">
        <div className="fixtures-header mb-16 text-center">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#DF301C] mb-4 drop-shadow-md">
            Match Center
          </h2>
          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tight drop-shadow-lg">
            Fixtures & Results
          </h3>
        </div>

        {/* 3D Coverflow Carousel Container */}
        <div className="relative flex-1 w-full flex items-center justify-center perspective-[1500px]">
          {matches.map((match, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            
            // Calculate Coverflow properties
            const isActive = offset === 0;
            const zIndex = 50 - absOffset;
            const rotateY = offset * -35; // Angle cards inward
            const translateX = offset * 250; // Spread out horizontally
            const translateZ = absOffset * -200; // Push back side cards
            const scale = isActive ? 1 : 0.8;
            const opacity = isActive ? 1 : 0.5;

            return (
              <div 
                key={idx} 
                onClick={() => setActiveIndex(idx)}
                className={`absolute w-full max-w-[600px] rounded-3xl p-6 md:p-10 bg-black/60 backdrop-blur-xl border border-white/20 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group ${isActive ? 'cursor-default' : 'cursor-pointer hover:border-amber-500'}`}
                style={{
                  zIndex,
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                }}
              >
                {/* Premium internal shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="relative z-10 flex flex-col justify-between h-full">
                  
                  {/* Top Bar */}
                  <div className="flex justify-between items-center mb-12 pb-4 border-b border-white/10">
                    <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-amber-400">
                      {match.competition}
                    </span>
                    <span className="text-[10px] md:text-xs text-slate-300 font-medium tracking-wide">
                      {match.date}
                    </span>
                  </div>
                  
                  {/* Teams & VS */}
                  <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex-1 text-center md:text-right">
                      <h4 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {match.team1}
                      </h4>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center px-4 shrink-0">
                      <span className="text-3xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-amber-300 to-amber-600 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]">
                        VS
                      </span>
                      <span className="mt-2 text-[9px] uppercase font-bold tracking-[0.3em] px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white">
                        {match.status}
                      </span>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {match.team2}
                      </h4>
                    </div>
                  </div>

                  {/* Result Bar */}
                  <div className="mt-12 text-center bg-white/10 rounded-xl py-3 border border-white/10 backdrop-blur-sm">
                    <span className="text-sm font-bold text-white tracking-wide">
                      {match.result}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-3 mt-10 relative z-50">
          {matches.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${activeIndex === idx ? 'bg-amber-500 scale-150 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>

        <div className="fixture-header mt-12 text-center relative z-50">
          <button className="px-10 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            Full Match Center
          </button>
        </div>
      </div>
    </section>
  );
};
