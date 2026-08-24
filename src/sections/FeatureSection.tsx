'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Shield, TrendingUp } from 'lucide-react';

export const FeatureSection: React.FC = () => {
  return (
    <section id="features" className="py-24 md:py-32 px-6 bg-slate-900 border-t border-slate-800 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        <div className="text-center space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.3em] uppercase text-[#DF301C]"
          >
            Our Core Pillars
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black tracking-tight text-white"
          >
            Built for Excellence.
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-6 md:h-[600px]">

          {/* Card 1: Player Development (Spans 2 cols, 2 rows) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-1 md:col-span-2 md:row-span-2 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700/50 flex flex-col justify-end relative overflow-hidden group"
          >
            <div className="absolute top-8 right-8 w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-orange-400" />
            </div>
            <div className="space-y-4 relative z-10">
              <h4 className="text-3xl md:text-4xl font-black text-white">Player Development</h4>
              <p className="text-slate-400 text-lg max-w-md">
                Comprehensive training programs for U-14 to Senior levels, focusing on technical skills, fitness, and match awareness under certified coaches.
              </p>
            </div>
            <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Card 2: Professional Competitions (Spans 2 cols, 1 row) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1 md:col-span-2 p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 flex flex-col justify-center relative overflow-hidden group hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center shrink-0">
                <Trophy className="w-7 h-7 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Elite Tournaments</h4>
                <p className="text-slate-400">Hosting highly competitive divisional and inter-district leagues year-round.</p>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Community (Spans 1 col, 1 row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-1 p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 flex flex-col items-start justify-between relative group hover:bg-slate-800 transition-colors"
          >
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Community</h4>
            <p className="text-sm text-slate-400">Building a passionate fan base across 8 districts.</p>
          </motion.div>

          {/* Card 4: Integrity (Spans 1 col, 1 row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-1 p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 flex flex-col items-start justify-between relative group hover:bg-slate-800 transition-colors"
          >
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Integrity</h4>
            <p className="text-sm text-slate-400">Fair play and transparent governance.</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
