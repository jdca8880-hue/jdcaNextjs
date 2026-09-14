'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/utilities/cn';

export const Navbar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show when near the very top
      if (currentScrollY <= 20) {
        setIsVisible(true);
        setIsScrolled(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      setIsScrolled(true);

      // Keep visible if mobile navigation menu is open
      if (mobileMenuOpen) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Avoid hiding on bottom rubber-banding
      if (window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 10) {
        return;
      }

      const diff = currentScrollY - lastScrollY.current;

      // 10px threshold to prevent jitter
      if (diff > 10) {
        // Scrolling down -> hide navbar
        setIsVisible(false);
      } else if (diff < -10) {
        // Scrolling up -> reveal navbar
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#intro' },
    { name: 'Cricket', href: '#tournaments' }
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b",
          isVisible 
            ? "translate-y-0 opacity-100 pointer-events-auto" 
            : "-translate-y-full opacity-0 pointer-events-none",
          isScrolled 
            ? "bg-slate-950/95 backdrop-blur-md border-white/10 py-4 md:py-5 shadow-lg" 
            : "bg-slate-900/80 backdrop-blur-sm border-white/5 py-6 md:py-8 shadow-md"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Wordmark */}
          <Link href="/" className="flex items-center gap-3 md:gap-4">
            <img 
              src="/jdcalogo.png" 
              alt="JDCA Logo" 
              className="w-12 h-12 md:w-16 md:h-16 object-contain"
            />
            <div className="flex flex-col justify-center">
              <span className="font-black text-2xl md:text-4xl tracking-tight text-white leading-none">JDCA</span>
              <span className="text-xs md:text-sm font-semibold tracking-[0.15em] text-white/80 uppercase mt-1 hidden sm:block">
                Jabalpur Division Cricket Association
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href}
                className="px-4 py-2 rounded-md text-base font-bold text-slate-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right side CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="#fixtures" className="text-base font-bold text-white/90 hover:text-white transition-colors">
              Fixtures & Results
            </Link>
            <Link 
              href="#contact" 
              className="px-5 py-2 text-base font-bold bg-white text-black rounded hover:bg-slate-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              Contact
            </Link>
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
              <Link 
                key={link.name} 
                href={link.href}
                className="text-2xl font-bold text-white hover:text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
              <Link 
                href="#fixtures" 
                className="text-xl font-bold text-white/90 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Fixtures & Results
              </Link>
              <Link 
                href="#contact" 
                className="text-xl font-bold text-white hover:text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
