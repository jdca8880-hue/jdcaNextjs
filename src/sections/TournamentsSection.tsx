"use client";

import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

const VerticalRightWave = ({ color }: { color: string }) => (
  <div className="hidden md:block absolute right-0 top-0 h-full w-[40px] translate-x-[99%] z-20 overflow-hidden leading-[0]">
    <svg viewBox="0 0 100 800" preserveAspectRatio="none" className="w-full h-full" style={{ fill: color }}>
      <path d="M50 0 C 100 66, 100 133, 50 200 C 0 266, 0 333, 50 400 C 100 466, 100 533, 50 600 C 0 666, 0 733, 50 800 L 0 800 L 0 0 Z" />
    </svg>
  </div>
);

const HorizontalBottomWave = ({ color }: { color: string }) => (
  <div className="block md:hidden absolute bottom-0 left-0 w-full h-[30px] translate-y-[99%] z-20 overflow-hidden leading-[0]">
    <svg viewBox="0 0 800 100" preserveAspectRatio="none" className="w-full h-full" style={{ fill: color }}>
      <path d="M0 50 C 66 100, 133 100, 200 50 C 266 0, 333 0, 400 50 C 466 100, 533 100, 600 50 C 666 0, 733 0, 800 50 L 800 0 L 0 0 Z" />
    </svg>
  </div>
);

interface Tournament {
  _id?: string;
  name: string;
  tag: string;
  description?: string;
  imageUrl?: string;
}

interface TournamentsSectionProps {
  tournaments?: Tournament[];
}

export const TournamentsSection: React.FC<TournamentsSectionProps> = ({ tournaments: sanityTournaments = [] }) => {
  const containerRef = useRef(null);

  // Fallback if no tournaments provided from Sanity
  const defaultTournaments = [
    {
      name: 'Inter-District Cricket',
      description: 'Inter-district competitions bring together representative teams from across the division. Categories include Senior Men, Boys\' Age-Group, Senior Women, and Girls\' Age-Group.',
      tag: 'Representative',
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: 'N. M. Patel Cricket Tournament',
      description: 'An inter-club \'A\' Grade multi-day cricket competition associated with the Jabalpur Division.',
      tag: 'Multi-Day',
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: 'Late Raju Dubey T20',
      description: 'A T20 tournament conducted within the Jabalpur divisional cricket structure.',
      tag: 'T20',
      image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: 'Jabalpur Premier League',
      description: 'A local league providing another competitive platform for cricket in the region.',
      tag: 'League',
      image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: 'Inter Block Cricket Tournament',
      description: 'A competition designed to expand participation and competitive opportunities across different parts of the division.',
      tag: 'Development',
      image: "https://images.unsplash.com/photo-1624194697486-5318fb442751?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: 'C. L. Bhati T20 Tournament',
      description: 'A T20 competition forming part of the cricketing calendar associated with the Jabalpur Division.',
      tag: 'T20',
      image: "https://images.unsplash.com/photo-1587384474964-3a06ce1ce699?q=80&w=800&auto=format&fit=crop"
    },
  ];

  const displayTournaments = sanityTournaments.length > 0 ? sanityTournaments : defaultTournaments;

  // Using bright, vivid hex codes for punchy cards
  const colors = [
    { bg: '#3B82F6', text: '#ffffff', sub: 'rgba(255,255,255,0.9)', tagBg: '#1D4ED8' }, // Bright Blue
    { bg: '#EC4899', text: '#ffffff', sub: 'rgba(255,255,255,0.9)', tagBg: '#BE185D' }, // Bright Pink
    { bg: '#F97316', text: '#ffffff', sub: 'rgba(255,255,255,0.9)', tagBg: '#C2410C' }, // Bright Orange
    { bg: '#10B981', text: '#ffffff', sub: 'rgba(255,255,255,0.9)', tagBg: '#047857' }, // Bright Emerald
    { bg: '#8B5CF6', text: '#ffffff', sub: 'rgba(255,255,255,0.9)', tagBg: '#6D28D9' }, // Bright Violet
    { bg: '#06B6D4', text: '#ffffff', sub: 'rgba(255,255,255,0.9)', tagBg: '#0E7490' }, // Bright Cyan
  ];

  return (
    <section id="tournaments" className="w-full py-24 md:py-32 bg-[#FBE8CE] border-b border-[#ebd2b3]" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">
            Where Competition Builds Champions
          </h2>
          <h3 className="text-[6rem] md:text-5xl font-black font-poppins text-slate-900 tracking-tight mb-6">
            Cricket Across the Division
          </h3>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            JDCA has conducted a variety of inter-district, club and T20 competitions designed to provide regular competitive opportunities.
          </p>
        </div>

        {/* Sticky Stacked Cards Layout */}
        <div className="flex flex-col gap-6 relative pb-24">
          {displayTournaments.map((t, idx) => {
            const topOffset = 120 + (idx * 30);
            const c = colors[idx % colors.length];
            
            return (
              <motion.div 
                key={idx} 
                className="group sticky w-full max-w-4xl mx-auto rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row h-auto md:h-[400px]"
                style={{ top: `${topOffset}px`, zIndex: idx, backgroundColor: c.bg, color: c.text }}
                initial={{ opacity: 0, y: 150 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {/* Content Block (Left side on desktop) */}
                <div className="p-8 md:p-12 w-full md:w-1/2 flex flex-col relative z-10 justify-center" style={{ backgroundColor: c.bg, color: c.text }}>
                  <div className="mb-6">
                    <span className="text-xs font-black uppercase tracking-widest px-4 py-2 rounded shadow-md" style={{ backgroundColor: c.tagBg, color: c.text }}>
                      {t.tag}
                    </span>
                  </div>
                  <h4 className="text-3xl font-black mb-6 leading-tight drop-shadow-md">
                    {t.name}
                  </h4>
                  <p className="text-lg font-medium leading-relaxed" style={{ color: c.sub }}>
                    {t.description}
                  </p>
                  <VerticalRightWave color={c.bg} />
                  <HorizontalBottomWave color={c.bg} />
                </div>

                {/* Image Block (Right side on desktop) */}
                <div className="relative w-full md:w-1/2 h-64 md:h-full overflow-hidden">
                  {t.imageUrl || (t as any).image ? (
                    <img 
                      src={t.imageUrl || (t as any).image} 
                      alt={t.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 w-full h-full bg-slate-200 flex items-center justify-center">
                      <span className="text-slate-400 font-bold uppercase text-sm tracking-widest">No Image</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <AnimatedButton>
            Explore All Tournaments
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
};
