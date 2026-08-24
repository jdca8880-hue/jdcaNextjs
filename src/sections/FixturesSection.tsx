'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedButton } from '@/components/ui/AnimatedButton';

const TOURNAMENTS = [
  {
    id: 'all',
    name: 'All Matches',
    matches: [
      { id: 1, date: '14 Nov 2026', time: '09:30 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur City XI', team2: 'Katni District', status: 'Upcoming', result: '-', tournament: 'Senior Divisional' },
      { id: 4, date: '20 Nov 2026', time: '14:00 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur Queens', team2: 'Narsinghpur Royals', status: 'Live', result: 'JBP needs 42 in 30 balls', tournament: 'Women’s T20 League' },
      { id: 6, date: '11 Nov 2026', time: '09:00 IST', venue: 'Railway Stadium', team1: 'Mandla District U19', team2: 'Seoni District U19', status: 'Completed', result: 'Mandla won by 4 wkts', tournament: 'Under-19 Inter-District' },
    ]
  },
  {
    id: 'senior',
    name: 'Senior',
    matches: [
      { id: 1, date: '14 Nov 2026', time: '09:30 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur City XI', team2: 'Katni District', status: 'Upcoming', result: '-', tournament: 'Senior Divisional' },
      { id: 2, date: '15 Nov 2026', time: '09:30 IST', venue: 'Railway Stadium', team1: 'Seoni District', team2: 'Mandla District', status: 'Upcoming', result: '-', tournament: 'Senior Divisional' },
      { id: 3, date: '10 Nov 2026', time: '09:30 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur City XI', team2: 'Narsinghpur', status: 'Completed', result: 'Jabalpur won by 8 wkts', tournament: 'Senior Divisional' },
    ]
  },
  {
    id: 'junior',
    name: 'Junior',
    matches: [
      { id: 6, date: '11 Nov 2026', time: '09:00 IST', venue: 'Railway Stadium', team1: 'Mandla District U19', team2: 'Seoni District U19', status: 'Completed', result: 'Mandla won by 4 wkts', tournament: 'Under-19 Inter-District' },
      { id: 7, date: '12 Nov 2026', time: '09:00 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur U19', team2: 'Katni U19', status: 'Completed', result: 'Match Drawn', tournament: 'Under-19 Inter-District' },
    ]
  },
  {
    id: 'womens',
    name: 'Women\'s',
    matches: [
      { id: 4, date: '20 Nov 2026', time: '14:00 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur Queens', team2: 'Narsinghpur Royals', status: 'Live', result: 'JBP needs 42 in 30 balls', tournament: 'Women’s T20 League' },
      { id: 5, date: '21 Nov 2026', time: '14:00 IST', venue: 'Railway Stadium', team1: 'Katni Strikers', team2: 'Mandla Stars', status: 'Upcoming', result: '-', tournament: 'Women’s T20 League' },
    ]
  },
  {
    id: 'club',
    name: 'Club',
    matches: [
      { id: 8, date: '01 Dec 2026', time: '09:30 IST', venue: 'Wright Town Stadium', team1: 'Tech Titans', team2: 'Finance Kings', status: 'Upcoming', result: '-', tournament: 'N.M. Patel Trophy' },
    ]
  },
  {
    id: 't20',
    name: 'T20',
    matches: [
      { id: 9, date: '05 Dec 2026', time: '18:00 IST', venue: 'Wright Town Stadium', team1: 'Jabalpur Kings', team2: 'Katni Royals', status: 'Upcoming', result: '-', tournament: 'Late Raju Dubey T20' },
    ]
  }
];

export const FixturesSection: React.FC = () => {
  const [activeTournament, setActiveTournament] = useState(TOURNAMENTS[0].id);

  const currentTournament = TOURNAMENTS.find(t => t.id === activeTournament) || TOURNAMENTS[0];

  return (
    <section id="fixtures" className="w-full py-24 md:py-32 relative bg-slate-950 overflow-hidden border-t border-slate-800">
      {/* Premium Dark Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed opacity-10 grayscale"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2000&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col">
        <div className="fixtures-header mb-12 text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-sm font-bold tracking-[0.3em] uppercase text-[#DF301C] mb-4 drop-shadow-sm"
          >
            Match Center
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4"
          >
            Every Match. Every Result. One Place.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Follow cricket happening across the Jabalpur Division.
          </motion.p>
        </div>

        {/* Tournament Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {TOURNAMENTS.map((tournament) => (
            <button
              key={tournament.id}
              onClick={() => setActiveTournament(tournament.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeTournament === tournament.id 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                : 'bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-white backdrop-blur-md border border-slate-800'
              }`}
            >
              {tournament.name}
            </button>
          ))}
        </div>

        {/* Fixture Table */}
        <div className="w-full overflow-x-auto pb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTournament}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="min-w-[900px] w-full rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 overflow-hidden shadow-2xl"
            >
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/80 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                    <th className="p-6 font-bold">Tournament</th>
                    <th className="p-6 font-bold">Date & Time</th>
                    <th className="p-6 font-bold">Match</th>
                    <th className="p-6 font-bold">Venue</th>
                    <th className="p-6 font-bold text-center">Status</th>
                    <th className="p-6 font-bold text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {currentTournament.matches.map((match) => (
                    <tr key={match.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="p-6">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                          {match.tournament}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="font-bold text-white whitespace-nowrap">{match.date}</div>
                        <div className="text-sm text-slate-400">{match.time}</div>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-slate-200">{match.team1}</span>
                          <span className="text-xs font-black text-slate-600 italic">VS</span>
                          <span className="font-bold text-slate-200">{match.team2}</span>
                        </div>
                      </td>
                      <td className="p-6 text-sm text-slate-300">
                        {match.venue}
                      </td>
                      <td className="p-6 text-center">
                        <span className={`inline-flex items-center justify-center px-3 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full ${
                          match.status === 'Live' ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse' :
                          match.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                          'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}>
                          {match.status}
                        </span>
                      </td>
                      <td className="p-6 text-right font-medium text-sm text-slate-300">
                        {match.result}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500 italic">
            * Fixtures, teams, venues and results should be published only after confirmation through the relevant official competition records.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <AnimatedButton>
            View All Fixtures & Results
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
};
