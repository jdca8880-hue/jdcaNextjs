'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';

import { Skeleton } from '@/components/Skeleton';

interface Official {
  _id?: string;
  name: string;
  role: string;
  quote?: string;
  imageUrl?: string;
}

interface OfficialsSectionProps {
  officials?: Official[];
}

export const OfficialsSection: React.FC<OfficialsSectionProps> = ({ officials: sanityOfficials = [] }) => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(2); // Start near the middle
  const officials = sanityOfficials;
  const isLoading = officials.length === 0;

  // Simulate loading state only if no data is provided (e.g., initial load before props arrive)
  useEffect(() => {
    // If we have officials, no need to simulate loading
  }, [officials]);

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
      {/* Premium Dark Background */}
      <div className="absolute inset-0 z-[-1] bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed opacity-30 grayscale"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col h-[700px]">
        <div className="officials-header mb-16 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4 drop-shadow-sm">The People Behind the Game</h2>
          <h3 className="text-[6rem] md:text-6xl font-black font-poppins text-white tracking-tight">JDCA Management</h3>
        </div>

        {/* Carousel Container */}
        <div className="relative flex-1 w-full flex items-center justify-center perspective-[2000px] pointer-events-none">
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translateZ(-400px) rotateY(${-activeIndex * (360 / (isLoading ? 5 : officials.length))}deg)`
            }}
          >
            {isLoading ? (
              // Skeleton Loading State
              Array.from({ length: 5 }).map((_, idx) => {
                const theta = idx * (360 / 5);
                const radius = 400;
                const normalizedActive = ((activeIndex % 5) + 5) % 5;
                const isActive = idx === normalizedActive;
                const opacity = isActive ? 1 : 0.4;

                return (
                  <div 
                    key={idx} 
                    className="absolute w-full max-w-[300px] bg-white p-4 rounded-2xl shadow-2xl flex flex-col items-center pointer-events-none"
                    style={{
                      transform: `rotateY(${theta}deg) translateZ(${radius}px)`,
                      opacity,
                    }}
                  >
                    <div className="relative z-10 w-full aspect-square rounded-xl overflow-hidden mb-6">
                      <Skeleton className="w-full h-full" />
                    </div>
                    <div className="flex flex-col items-center w-full space-y-3 pb-2">
                      <Skeleton className="h-6 w-3/4" />
                      <div className="w-10 h-1 bg-slate-200 rounded-full" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-3 w-1/3" />
                    </div>
                  </div>
                );
              })
            ) : (
              // Render Actual Officials
              officials.map((off, idx) => {
                // Fixed angle of this card on the cylinder
                const theta = idx * (360 / officials.length);
                const radius = 400; // The radius of our cylinder
                
                // Normalize activeIndex to determine which card is currently in front
                const normalizedActive = ((activeIndex % officials.length) + officials.length) % officials.length;
                const isActive = idx === normalizedActive;
                const opacity = isActive ? 1 : 0.4;

                const cardColors = [
                  'bg-amber-50',
                  'bg-sky-50',
                  'bg-emerald-50',
                  'bg-rose-50',
                  'bg-purple-50',
                  'bg-indigo-50'
                ];
                const bgColor = cardColors[idx % cardColors.length];

                const handleClick = () => {
                  if (isActive) return;
                  // Calculate shortest rotation path to the clicked card
                  let diff = idx - normalizedActive;
                  const half = Math.floor(officials.length / 2);
                  if (diff > half) diff -= officials.length;
                  else if (diff < -half) diff += officials.length;
                  setActiveIndex(prev => prev + diff);
                };

                return (
                  <div 
                    key={idx} 
                    onClick={handleClick}
                    className={`absolute w-full max-w-[300px] p-1.5 rounded-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-2xl flex flex-col items-center group pointer-events-auto bg-gradient-to-br from-[#FF9933] via-white to-[#138808] ${isActive ? 'cursor-default' : 'cursor-pointer hover:opacity-100'}`}
                    style={{
                      // Cards stay at a fixed place on the cylinder! No wrap-around jumps!
                      transform: `rotateY(${theta}deg) translateZ(${radius}px)`,
                      opacity,
                    }}
                  >
                    {/* Inner Colored Card */}
                    <div className={`w-full h-full ${bgColor} rounded-xl p-4 flex flex-col items-center relative z-10`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />
                      
                      {/* Large Photo taking up top half with thin border */}
                      <div className="relative z-10 w-full aspect-square bg-slate-200 rounded-lg flex items-center justify-center shadow-sm overflow-hidden border border-slate-200 transition-colors">
                        {off.imageUrl ? (
                          <img src={off.imageUrl} alt={off.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" draggable="false" />
                        ) : (
                          <span className="text-slate-400 font-bold tracking-widest text-[10px] uppercase">No Image</span>
                        )}
                      </div>
                      
                      <div className="flex flex-col items-center w-full pt-6 pb-2 space-y-3 relative z-10">
                        <h4 className="text-xl font-black text-slate-900 text-center">{off.name}</h4>
                        <div className="w-10 h-1 bg-[#DF301C] rounded-full group-hover:w-16 transition-all duration-500" />
                        <p className="text-[11px] font-bold text-[#DF301C] uppercase tracking-widest text-center">{off.role}</p>
                        {off.quote && <p className="text-[10px] font-medium text-slate-600 text-center italic tracking-wider line-clamp-2">"{off.quote}"</p>}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-4 mt-8 relative z-50">
          {officials.map((_, idx) => {
            const normalizedActive = ((activeIndex % officials.length) + officials.length) % officials.length;
            const isActive = idx === normalizedActive;
            return (
              <button
                key={idx}
                onClick={() => {
                  let diff = idx - normalizedActive;
                  const half = Math.floor(officials.length / 2);
                  if (diff > half) diff -= officials.length;
                  else if (diff < -half) diff += officials.length;
                  setActiveIndex(prev => prev + diff);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${isActive ? 'bg-[#DF301C] scale-150 shadow-[0_0_10px_rgba(223,48,28,0.8)]' : 'bg-white/30 hover:bg-white/50'}`}
              />
            );
          })}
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
