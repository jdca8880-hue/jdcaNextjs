'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-white/10 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand & Desc */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-1">JDCA</h2>
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-widest mb-6">
              Jabalpur Division Cricket Association
            </h3>
            <p className="text-sm leading-relaxed max-w-sm mb-8">
              The official digital presence of Jabalpur Division Cricket Association. Dedicated to developing and promoting cricket across the Jabalpur Division.
            </p>
            {/* Social Icons Placeholder */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors" aria-label="Facebook">
                <span className="text-xs font-bold">FB</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors" aria-label="Instagram">
                <span className="text-xs font-bold">IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors" aria-label="YouTube">
                <span className="text-xs font-bold">YT</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors" aria-label="X (Twitter)">
                <span className="text-xs font-bold">X</span>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About</a></li>
              <li><a href="#cricket" className="hover:text-emerald-400 transition-colors">Cricket</a></li>
              <li><a href="#tournaments" className="hover:text-emerald-400 transition-colors">Tournaments</a></li>
              <li><a href="#players" className="hover:text-emerald-400 transition-colors">Players</a></li>
              <li><a href="#officials" className="hover:text-emerald-400 transition-colors">Officials</a></li>
              <li><a href="#venues" className="hover:text-emerald-400 transition-colors">Venues</a></li>
              <li><a href="#news" className="hover:text-emerald-400 transition-colors">News</a></li>
            </ul>
          </div>

          {/* Match Center */}
          <div>
            <h4 className="text-white font-bold mb-6">Match Center</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#fixtures" className="hover:text-emerald-400 transition-colors">Fixtures</a></li>
              <li><a href="#results" className="hover:text-emerald-400 transition-colors">Results</a></li>
              <li><a href="#live" className="hover:text-emerald-400 transition-colors">Live Scores</a></li>
              <li><a href="#tournaments" className="hover:text-emerald-400 transition-colors">Tournaments</a></li>
            </ul>
          </div>

          {/* Contact & Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex flex-col">
                <span className="text-xs uppercase text-slate-500 mb-1">Office Address</span>
                <span>Jabalpur, Madhya Pradesh<br/>India</span>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase text-slate-500 mb-1">Email</span>
                <a href="mailto:contact@jdca.example.com" className="hover:text-emerald-400 transition-colors">contact@jdca.example.com</a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase text-slate-500 mb-1">Phone</span>
                <a href="tel:+910000000000" className="hover:text-emerald-400 transition-colors">+91 0000 000000</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 Jabalpur Division Cricket Association. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Notices</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
