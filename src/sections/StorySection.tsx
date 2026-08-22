'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAPContext } from '@/hooks/useGSAPContext';

export const StorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const horizontalScrollRef = useRef<HTMLDivElement>(null);

  const milestones = [
    { year: '1956', title: 'Founded', description: 'JDCA was established, laying the foundation for cricket in Jabalpur.' },
    { year: '2000', title: 'First District Championship', description: 'Inaugural tournament featuring 8 districts.' },
    { year: '2015', title: 'Women’s Cricket Initiative', description: 'Launch of dedicated women’s cricket programs.' },
    { year: '2023', title: 'Digital Transformation', description: 'Website revamp and introduction of modern analytics.' },
    { year: '2025', title: 'First Division Stadium', description: 'Opening of the new multi-purpose cricket facility.' },
    { year: '2026', title: 'Future Vision', description: 'Roadmap for expanding grassroots and elite pathways.' },
  ];

  useGSAPContext(() => {
    // Horizontal Scroll Effect
    const scrollEl = horizontalScrollRef.current;
    if (scrollEl) {
      const getScrollAmount = () => -(scrollEl.scrollWidth - window.innerWidth);
      
      const tween = gsap.to(scrollEl, {
        x: getScrollAmount,
        ease: 'none',
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${scrollEl.scrollWidth}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
      });
    }
  }, sectionRef);

  return (
    <section 
      ref={sectionRef} 
      id="story" 
      className="relative w-full h-[75vh] bg-stone-900 text-white mt-24 z-20 flex flex-col justify-center"
    >
      {/* Torn Paper SVG Divider (Top) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-30" style={{ transform: 'translateY(-99%)' }}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] md:h-[60px]">
          <path 
            d="M0,120 L0,20 L20,40 L40,15 L60,35 L80,10 L100,40 L120,5 L140,30 L160,10 L180,45 L200,15 L220,35 L240,5 L260,30 L280,15 L300,40 L320,10 L340,35 L360,15 L380,45 L400,10 L420,35 L440,5 L460,40 L480,15 L500,35 L520,10 L540,40 L560,20 L580,45 L600,10 L620,35 L640,5 L660,30 L680,15 L700,40 L720,10 L740,35 L760,15 L780,45 L800,10 L820,35 L840,5 L860,40 L880,15 L900,35 L920,10 L940,40 L960,20 L980,45 L1000,10 L1020,35 L1040,5 L1060,30 L1080,15 L1100,40 L1120,10 L1140,35 L1160,15 L1180,45 L1200,10 L1200,120 Z" 
            className="fill-stone-900"
          ></path>
        </svg>
      </div>

      <div className="absolute top-16 left-8 md:left-24 z-40">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-400 mb-2">Our Journey</h2>
        <h3 className="text-4xl md:text-7xl font-black text-white tracking-tight drop-shadow-xl shadow-black">JDCA Story</h3>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="w-full h-full overflow-hidden absolute inset-0 pt-32 pointer-events-none">
        <div ref={horizontalScrollRef} className="flex flex-nowrap w-max h-full items-center px-[20vw] pb-12 z-20 pointer-events-auto">
          {milestones.map((m, idx) => (
            <div 
              key={idx} 
              className="w-[80vw] md:w-[50vw] lg:w-[400px] h-[450px] mx-8 shrink-0 relative bg-stone-800 p-10 rounded-2xl border border-white/5 shadow-2xl flex flex-col justify-center"
            >
            <div className="absolute -top-12 -right-4 p-4 opacity-10 pointer-events-none">
              <span className="text-[12rem] font-black leading-none">{idx + 1}</span>
            </div>
            <h4 className="text-5xl font-black text-slate-300 mb-4 relative z-10">{m.year}</h4>
            <div className="w-16 h-1.5 bg-slate-600 mb-8" />
            <h5 className="text-2xl font-bold text-white mb-4 relative z-10">{m.title}</h5>
            <p className="text-base text-slate-400 leading-relaxed relative z-10">{m.description}</p>
          </div>
        ))}
        {/* Spacer for the end to ensure you can scroll past the last item */}
        <div className="w-[10vw] shrink-0" />
        </div>
      </div>
      
      {/* Torn Paper SVG Divider (Bottom) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-30 rotate-180" style={{ transform: 'translateY(99%)' }}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] md:h-[60px]">
          <path 
            d="M0,120 L0,20 L20,40 L40,15 L60,35 L80,10 L100,40 L120,5 L140,30 L160,10 L180,45 L200,15 L220,35 L240,5 L260,30 L280,15 L300,40 L320,10 L340,35 L360,15 L380,45 L400,10 L420,35 L440,5 L460,40 L480,15 L500,35 L520,10 L540,40 L560,20 L580,45 L600,10 L620,35 L640,5 L660,30 L680,15 L700,40 L720,10 L740,35 L760,15 L780,45 L800,10 L820,35 L840,5 L860,40 L880,15 L900,35 L920,10 L940,40 L960,20 L980,45 L1000,10 L1020,35 L1040,5 L1060,30 L1080,15 L1100,40 L1120,10 L1140,35 L1160,15 L1180,45 L1200,10 L1200,120 Z" 
            className="fill-stone-900"
          ></path>
        </svg>
      </div>
    </section>
  );
};
