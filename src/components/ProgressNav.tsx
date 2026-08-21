'use client';

import React from 'react';
import { useLenis } from '@/hooks/useLenis';

export const ProgressNav: React.FC = () => {
  const lenis = useLenis();

  const handleScrollTo = (target: string) => {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    }
  };

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden md:flex flex-col items-center space-y-6 mix-blend-difference text-white/50">
      <div 
        className="w-1 h-12 bg-white/20 rounded-full relative overflow-hidden"
      >
        <div id="nav-progress-bar" className="absolute top-0 left-0 w-full bg-white h-0 rounded-full" />
      </div>
      
      <div className="flex flex-col space-y-4">
        {[
          { id: '#hero-start', label: 'Intro' },
          { id: '#intro', label: 'About' },
          { id: '#cricket', label: 'Our Cricket' },
          { id: '#tournaments', label: 'Tournaments' },
          { id: '#fixtures', label: 'Fixtures' },
          { id: '#players', label: 'Players' },
          { id: '#officials', label: 'Officials' },
          { id: '#venues', label: 'Venues' },
          { id: '#news', label: 'News' },
          { id: '#story', label: 'Story' },
          { id: '#cta', label: 'Contact' },
        ].map((marker, idx) => (
          <button
            key={idx}
            onClick={() => handleScrollTo(marker.id)}
            className="group relative flex items-center justify-center w-8 h-8 focus:outline-none"
            aria-label={`Scroll to ${marker.label}`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white/30 transition-transform duration-300 group-hover:scale-150 group-hover:bg-white" />
            <span className="absolute right-10 text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap text-white">
              {marker.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};
