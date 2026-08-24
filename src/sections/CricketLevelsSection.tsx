"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const CricketLevelsSection: React.FC = () => {
  
  const levels = [
    {
      title: 'Junior Cricket',
      subtitle: 'The Foundation',
      description: 'Foundational age-group tournaments designed for progressive development across under-13, 15, and 18 categories.',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop',
      accent: 'bg-blue-500',
      span: 'lg:col-span-7 lg:row-span-2', // Massive left card
      details: [
        { name: "Boys' Under-13 & 15", desc: "Early competitive inter-district platforms." },
        { name: "Boys' Under-18", desc: "Crucial development and match experience." },
      ]
    },
    {
      title: 'Senior Men\'s',
      subtitle: 'The Pinnacle',
      description: 'The highest level of inter-district men\'s competition within the divisional structure.',
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
      accent: 'bg-[#DF301C]',
      span: 'lg:col-span-5 lg:row-span-1', // Top right
      details: [
        { name: "Inter-District", desc: "Highest level of competition." },
      ]
    },
    {
      title: 'Women\'s Cricket',
      subtitle: 'Excellence',
      description: 'Supporting participation and excellence across all female age groups and senior levels.',
      image: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=800&auto=format&fit=crop',
      accent: 'bg-emerald-500',
      span: 'lg:col-span-5 lg:row-span-1', // Bottom right
      details: [
        { name: "Opportunities", desc: "Providing cricketers the chance to progress." }
      ]
    },
  ];

  return (
    <section id="cricket-levels" className="w-full py-24 md:py-32 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4"
          >
            A Pathway for Every Cricketer
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6"
          >
            From Young Talent to Senior Cricket
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 font-medium leading-relaxed"
          >
            Competitive cricket within the Jabalpur Division spans multiple age groups and categories, creating opportunities for players to progress through organized cricket.
          </motion.p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[300px]">
          {levels.map((level, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={`group relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white ${level.span}`}
            >
              {/* Background Image */}
              <img 
                src={level.image} 
                alt={level.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
              />
              
              {/* Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
              
              {/* Content Box */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                <div className="relative z-10 transform transition-transform duration-500 group-hover:translate-y-[-10px]">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white mb-4 shadow-md ${level.accent}`}>
                    {level.subtitle}
                  </span>
                  <h4 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight drop-shadow-md">
                    {level.title}
                  </h4>
                  <p className="text-sm md:text-base text-slate-200 font-medium mb-4 line-clamp-2">
                    {level.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto overflow-hidden transition-all duration-500">
                    {level.details.map((detail, dIdx) => (
                      <div key={dIdx} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                        <h5 className="text-xs font-bold text-white mb-1 uppercase tracking-wider">{detail.name}</h5>
                        <p className="text-[10px] text-slate-300 font-medium leading-relaxed">{detail.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
