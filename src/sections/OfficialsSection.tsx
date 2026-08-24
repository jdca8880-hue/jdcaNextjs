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
          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tight">JDCA Management</h3>
        </div>

        {/* Carousel Container */}
        <div className="relative flex-1 w-full flex items-center justify-center perspective-[2000px] pointer-events-none">
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translateZ(-400px) rotateY(${-activeIndex * (360 / officials.length)}deg)`
            }}
          >
            {officials.map((off, idx) => {
              // Fixed angle of this card on the cylinder
              const theta = idx * (360 / officials.length);
              const radius = 400; // The radius of our cylinder
              
              // Normalize activeIndex to determine which card is currently in front
              const normalizedActive = ((activeIndex % officials.length) + officials.length) % officials.length;
              const isActive = idx === normalizedActive;
              const opacity = isActive ? 1 : 0.4;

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
                  className={`absolute w-full max-w-[300px] bg-white p-4 rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-2xl flex flex-col items-center group pointer-events-auto ${isActive ? 'cursor-default' : 'cursor-pointer hover:opacity-100'}`}
                  style={{
                    // Cards stay at a fixed place on the cylinder! No wrap-around jumps!
                    transform: `rotateY(${theta}deg) translateZ(${radius}px)`,
                    opacity,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                  
                  {/* Large Photo taking up top half with thin border */}
                  <div className="relative z-10 w-full aspect-square bg-slate-200 rounded-xl flex items-center justify-center shadow-sm overflow-hidden border border-slate-200 transition-colors">
                    <img src={off.image} alt={off.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" draggable="false" />
                  </div>
                  
                  <div className="flex flex-col items-center w-full pt-6 pb-2 space-y-3 relative z-10">
                    <h4 className="text-xl font-black text-slate-900 text-center">{off.name}</h4>
                    <div className="w-10 h-1 bg-[#DF301C] rounded-full group-hover:w-16 transition-all duration-500" />
                    <p className="text-[11px] font-bold text-[#DF301C] uppercase tracking-widest text-center">{off.designation}</p>
                    <p className="text-[10px] font-medium text-slate-500 text-center uppercase tracking-wider">{off.role}</p>
                  </div>
                </div>
              );
            })}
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
