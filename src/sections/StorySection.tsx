'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAPContext } from '@/hooks/useGSAPContext';

export const StorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const horizontalScrollRef = useRef<HTMLDivElement>(null);

  const milestones = [
    { year: 'Jabalpur', title: 'Headquarters', description: 'The historic heart of the division and the central hub for JDCA administration and premier tournaments.', bgColor: '#431407', cardColor: '#ea580c' }, // Orange 950
    { year: 'Katni', title: 'District Cricket', description: 'A key cricketing district contributing significant talent to the divisional squads.', bgColor: '#500724', cardColor: '#db2777' }, // Pink 950
    { year: 'Narsinghpur', title: 'District Cricket', description: 'Actively participating in all inter-district tournaments and grassroots development.', bgColor: '#083344', cardColor: '#0891b2' }, // Cyan 950
    { year: 'Seoni', title: 'District Cricket', description: 'A proud district fostering cricket culture and local competitions.', bgColor: '#3f6212', cardColor: '#65a30d' }, // Lime 950
    { year: 'Chhindwara', title: 'District Cricket', description: 'Home to passionate cricketing communities and robust local leagues.', bgColor: '#3b0764', cardColor: '#9333ea' }, // Purple 950
    { year: 'Balaghat', title: 'District Cricket', description: 'Driving cricket development in the southern part of the division.', bgColor: '#450a0a', cardColor: '#dc2626' }, // Red 950
    { year: 'Mandla', title: 'District Cricket', description: 'Expanding access to cricket facilities and structured tournaments.', bgColor: '#422006', cardColor: '#ca8a04' }, // Yellow 950
    { year: 'Dindori', title: 'District Cricket', description: 'A rapidly growing district in the JDCA family bringing new talent to the forefront.', bgColor: '#172554', cardColor: '#2563eb' }, // Blue 950
    { year: 'Pandhurna', title: 'District Cricket', description: 'The newest district in the division, recently integrated into the JDCA structure.', bgColor: '#022c22', cardColor: '#059669' }, // Emerald 950
  ];

  useGSAPContext(() => {
    // Horizontal Scroll Effect
    const scrollEl = horizontalScrollRef.current;
    if (scrollEl) {
      const getScrollAmount = () => -(scrollEl.scrollWidth - window.innerWidth);
      
      const tl = gsap.timeline();
      
      // Horizontal Scroll must span the entire timeline (duration 1)
      tl.to(scrollEl, { x: getScrollAmount, ease: 'none', duration: 1 }, 0);
      
      const maxScroll = scrollEl.scrollWidth - window.innerWidth;
      const cards = scrollEl.querySelectorAll('.story-card');
      
      // Calculate exact progress points for when each card hits the center
      cards.forEach((card, idx) => {
        if (idx === 0) return; // The first color is set via initial CSS
        
        const centerPos = (card as HTMLElement).offsetLeft + (card as HTMLElement).offsetWidth / 2 - window.innerWidth / 2;
        const progress = Math.max(0, Math.min(1, centerPos / maxScroll));
        
        const prevCard = cards[idx - 1] as HTMLElement;
        const prevCenter = prevCard.offsetLeft + prevCard.offsetWidth / 2 - window.innerWidth / 2;
        const prevProgress = Math.max(0, Math.min(1, prevCenter / maxScroll));
        
        const duration = progress - prevProgress;
        
        tl.to(sectionRef.current, { backgroundColor: milestones[idx].bgColor, ease: 'none', duration: duration }, prevProgress);
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${scrollEl.scrollWidth}`,
        pin: true,
        animation: tl,
        scrub: 1,
        invalidateOnRefresh: true,
      });
      
      // Refresh ScrollTrigger after a slight delay to ensure all preceding images are loaded
      // This fixes the "coming earlier" issue where start points are calculated incorrectly
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, sectionRef);

  return (
    <section 
      ref={sectionRef} 
      id="story" 
      className="relative w-full h-[75vh] text-white mt-24 z-20 flex flex-col justify-center"
      style={{ backgroundColor: '#ea580c' }} // Initial Orange
    >
      {/* Torn Paper SVG Divider (Top) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[15px] md:h-[60px] rotate-180">
          <path 
            d="M0,120 L0,20 L20,40 L40,15 L60,35 L80,10 L100,40 L120,5 L140,30 L160,10 L180,45 L200,15 L220,35 L240,5 L260,30 L280,15 L300,40 L320,10 L340,35 L360,15 L380,45 L400,10 L420,35 L440,5 L460,40 L480,15 L500,35 L520,10 L540,40 L560,20 L580,45 L600,10 L620,35 L640,5 L660,30 L680,15 L700,40 L720,10 L740,35 L760,15 L780,45 L800,10 L820,35 L840,5 L860,40 L880,15 L900,35 L920,10 L940,40 L960,20 L980,45 L1000,10 L1020,35 L1040,5 L1060,30 L1080,15 L1100,40 L1120,10 L1140,35 L1160,15 L1180,45 L1200,10 L1200,120 Z" 
            className="story-svg-divider"
            style={{ fill: '#FBE8CE' }}
          ></path>
        </svg>
      </div>

      <div className="absolute top-16 left-8 md:left-24 z-40">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-400 mb-2">Our Jurisdiction</h2>
        <h3 className="text-[6rem] md:text-5xl font-black font-poppins text-white tracking-tight drop-shadow-xl shadow-black">Districts</h3>
      </div>



      {/* Horizontal Scroll Track */}
      <div className="w-full h-full overflow-hidden absolute inset-0 pt-32 pointer-events-none">
        <div ref={horizontalScrollRef} className="flex flex-nowrap w-max h-full items-center pb-12 z-20 pointer-events-auto">
          {/* Spacer to push first card to center */}
          <div className="w-[50vw] md:w-[25vw] shrink-0" />
          
          {milestones.map((m, idx) => (
            <div 
              key={idx} 
              className="story-card w-[75vw] md:w-[50vw] lg:w-[400px] h-[380px] md:h-[450px] mx-4 md:mx-6 shrink-0 relative p-6 md:p-10 rounded-2xl border border-white/5 shadow-2xl flex flex-col justify-center"
              style={{ backgroundColor: m.cardColor }}
            >
            <div className="absolute -top-6 md:-top-12 -right-2 md:-right-4 p-4 opacity-10 pointer-events-none">
              <span className="text-[8rem] md:text-[12rem] font-black leading-none">{idx + 1}</span>
            </div>
            <h4 className="text-3xl md:text-4xl font-black text-slate-300 mb-2 md:mb-4 relative z-10">{m.year}</h4>
            <div className="w-12 md:w-16 h-1 md:h-1.5 bg-slate-600 mb-6 md:mb-8" />
            <h5 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-4 relative z-10">{m.title}</h5>
            <p className="text-sm md:text-base text-slate-300 md:text-slate-400 leading-relaxed relative z-10">{m.description}</p>
          </div>
        ))}
        
        {/* Spacer at the end to allow last card to reach center */}
        <div className="w-[50vw] md:w-[25vw] shrink-0" />
        </div>
      </div>
      
      {/* Torn Paper SVG Divider (Bottom) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[15px] md:h-[60px]">
          <path 
            d="M0,120 L0,20 L20,40 L40,15 L60,35 L80,10 L100,40 L120,5 L140,30 L160,10 L180,45 L200,15 L220,35 L240,5 L260,30 L280,15 L300,40 L320,10 L340,35 L360,15 L380,45 L400,10 L420,35 L440,5 L460,40 L480,15 L500,35 L520,10 L540,40 L560,20 L580,45 L600,10 L620,35 L640,5 L660,30 L680,15 L700,40 L720,10 L740,35 L760,15 L780,45 L800,10 L820,35 L840,5 L860,40 L880,15 L900,35 L920,10 L940,40 L960,20 L980,45 L1000,10 L1020,35 L1040,5 L1060,30 L1080,15 L1100,40 L1120,10 L1140,35 L1160,15 L1180,45 L1200,10 L1200,120 Z" 
            className="story-svg-divider"
            style={{ fill: '#FBE8CE' }}
          ></path>
        </svg>
      </div>
    </section>
  );
};
