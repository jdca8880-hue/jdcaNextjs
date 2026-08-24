'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/utilities/cn';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { 
      name: 'About', 
      href: '#about',
      subLinks: [
        { name: 'History', href: '#history' },
        { name: 'Committee & Officials', href: '#officials' },
        { name: 'Venues', href: '#venues' },
      ]
    },
    { 
      name: 'Cricket', 
      href: '#cricket',
      subLinks: [
        { name: 'Tournaments', href: '#tournaments' },
        { name: 'Players', href: '#players' },
        { name: 'Inter-District', href: '#inter-district' },
      ]
    },
    { name: 'News', href: '#news' },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-slate-950/95 backdrop-blur-md border-white/10 py-5 shadow-lg" 
            : "bg-slate-900/80 backdrop-blur-sm border-white/5 py-8 shadow-md"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Wordmark */}
          <a href="#" className="flex items-center gap-3">
            <img 
              src="/jdcalogo.png" 
              alt="JDCA Logo" 
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-xl md:text-2xl tracking-tight text-white leading-none">JDCA</span>
              <span className="text-[10px] md:text-xs font-medium tracking-widest text-white/80 uppercase mt-1 hidden sm:block">
                Jabalpur Division Cricket Association
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <a 
                  href={link.href}
                  className="px-4 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1"
                >
                  {link.name}
                  {link.subLinks && (
                    <svg className="w-4 h-4 ml-0.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>
                
                {/* Dropdown menu */}
                {link.subLinks && (
                  <div className="absolute top-full left-0 mt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="bg-white rounded-md shadow-xl py-2 flex flex-col border border-slate-100 overflow-hidden relative before:absolute before:-top-2 before:left-6 before:border-8 before:border-transparent before:border-b-white">
                      {link.subLinks.map(sub => (
                        <a 
                          key={sub.name}
                          href={sub.href} 
                          className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#DF301C] transition-colors"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#fixtures" className="text-sm font-semibold text-white/90 hover:text-white transition-colors">
              Fixtures & Results
            </a>
            <a 
              href="#contact" 
              className="px-5 py-2 text-sm font-medium bg-white text-black rounded hover:bg-slate-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md pt-24 px-6 lg:hidden">
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-2xl font-bold text-white hover:text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
              <a 
                href="#fixtures" 
                className="text-xl font-bold text-white/90 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Fixtures & Results
              </a>
              <a 
                href="#contact" 
                className="text-xl font-bold text-white hover:text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
