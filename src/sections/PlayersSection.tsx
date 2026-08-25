'use client';

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Skeleton } from '@/components/Skeleton';

interface PlayerStat {
  label: string;
  value: string;
}

interface Player {
  _id?: string;
  name: string;
  role: string;
  stats?: PlayerStat[];
  bio?: string;
  imageUrl?: string;
}

interface PlayersSectionProps {
  players?: Player[];
}

export const PlayersSection: React.FC<PlayersSectionProps> = ({ players = [] }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(2);
  
  // No loading state needed; data is fetched server-side via Sanity

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Falling carousel entrance animation
    gsap.fromTo(
      carouselRef.current,
      { y: -200, opacity: 0, scale: 0.8 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'elastic.out(1, 0.75)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );

    // Smoke effect animation
    gsap.to('.smoke-particle', {
      y: '-=150',
      x: 'random(-80, 80)',
      rotation: 'random(-45, 45)',
      opacity: 0,
      duration: 'random(4, 7)',
      stagger: {
        each: 0.5,
        repeat: -1,
        yoyo: true
      },
      ease: 'sine.inOut'
    });
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % players.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + players.length) % players.length);
  };

  return (
    <section ref={sectionRef} id="players" className="w-full py-32 relative overflow-hidden bg-transparent border-b border-slate-200 perspective-[1000px]">
      
      {/* Smoke Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-40">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="smoke-particle absolute bg-slate-300 rounded-full blur-[50px] mix-blend-multiply"
            style={{
              width: `${(i * 137 % 400) + 200}px`,
              height: `${(i * 251 % 400) + 200}px`,
              left: `${(i * 37) % 100}%`,
              bottom: '-20%',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="mb-20 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500 mb-4">The Players</h2>
          <h3 className="text-5xl md:text-[6rem] font-black font-poppins text-slate-900 tracking-tight">Featured Stars</h3>
        </div>

        {/* 3D Coverflow Carousel Container */}
        <div ref={carouselRef} className="relative w-full max-w-5xl h-[450px] flex items-center justify-center perspective-[1200px]">
          {(!players || players.length === 0) ? (
            <div className="text-slate-500 font-bold text-xl uppercase tracking-widest">No players featured yet.</div>
          ) : (
            // Render Actual Players
            players.map((p, idx) => {
              let offset = idx - activeIndex;
              if (offset < -2) offset += players.length;
              if (offset > 2) offset -= players.length;
              const isActive = offset === 0;
              const isVisible = Math.abs(offset) <= 2;
              const translateX = offset * 55;
              const scale = 1 - Math.abs(offset) * 0.15;
              const rotateY = offset > 0 ? -35 : offset < 0 ? 35 : 0;
              const zIndex = 100 - Math.abs(offset);
              const opacity = isVisible ? (1 - Math.abs(offset) * 0.3) : 0;

              return (
                <div 
                  key={p._id || idx}
                  onClick={() => setActiveIndex(idx)}
                  className="absolute w-[300px] md:w-[350px] transition-all duration-700 ease-out cursor-pointer"
                  style={{
                    transform: `translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg) translateZ(${isActive ? '50px' : '0px'})`,
                    zIndex,
                    opacity,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                >
                  {/* Tiranga Border Wrapper */}
                  <div className="p-[4px] rounded-2xl bg-gradient-to-br from-[#FF9933] via-white to-[#138808] shadow-2xl">
                    <div className="bg-white p-8 rounded-xl h-[400px] flex flex-col items-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.8),rgba(255,255,255,1))] z-0" />
                      
                      <div className="relative z-10 flex flex-col items-center w-full h-full text-center">
                        <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-6 overflow-hidden">
                          {p.imageUrl ? (
                            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" draggable="false" />
                          ) : (
                            <span className="text-slate-400 font-bold tracking-widest text-[10px] uppercase">No Image</span>
                          )}
                        </div>
                        
                        <h4 className="text-2xl font-black text-slate-900 mb-2">{p.name}</h4>
                        <div className="w-12 h-1 bg-slate-300 rounded-full mb-4" />
                        
                        <p className="text-base font-bold text-slate-700 mb-1">{p.role}</p>
                        
                        {p.stats && p.stats.length > 0 ? (
                          <div className="flex gap-4 mt-2">
                            {p.stats.slice(0, 2).map((stat, sIdx) => (
                              <div key={sIdx} className="text-center">
                                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">{stat.label}</p>
                                <p className="text-lg font-black text-slate-800">{stat.value}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm font-medium text-slate-500 mb-6 line-clamp-2">{p.bio}</p>
                        )}
                        
                        <div className="mt-auto w-full pt-4 border-t border-slate-100">
                          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">JDCA Star</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-16 flex items-center space-x-6">
          <button onClick={handlePrev} className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-900 hover:bg-slate-50 hover:scale-110 transition-all shadow-md">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button className="px-8 py-3 rounded-full bg-slate-900 text-white font-bold tracking-widest uppercase hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            View All Players
          </button>
          <button onClick={handleNext} className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-900 hover:bg-slate-50 hover:scale-110 transition-all shadow-md">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};
