'use client';

import React, { useRef } from 'react';
import { FrameCanvas, FrameCanvasRef } from '@/components/FrameCanvas';
import { ProgressNav } from '@/components/ProgressNav';
import { AnimatedButton } from '@/components/ui/AnimatedButton';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { FRAME_CONFIG } from '@/utilities/frameConfig';
import { gsap } from '@/utilities/gsap';

export const ShowcaseSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<FrameCanvasRef>(null);

  useGSAPContext(() => {
    const totalFrames = FRAME_CONFIG.totalFrames;

    // Master timeline for scrubbing and overlays
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true, // Direct scrub for zero latency frame rendering
        pin: '.pin-wrapper',
        onUpdate: (self) => {
          // Zero React re-renders: Map progress 0-1 to frame index 0-239
          if (canvasRef.current) {
            const rawIndex = Math.round(self.progress * (totalFrames - 1));
            const frameIndex = Math.max(0, Math.min(rawIndex, totalFrames - 1));
            canvasRef.current.renderFrame(frameIndex);
          }

          // Direct DOM update for ProgressNav bar
          gsap.set('#nav-progress-bar', { height: `${self.progress * 100}%` });
        },
      },
    });

    // --- Cinematic Text Moments ---
    // Instead of absolute times, use percentage mapping of the total scroll height

    // Initial Hero Text Fade out (0% -> 10%)
    timeline.to('.hero-content', { opacity: 0, y: -40, duration: 0.1 }, 0);

    // Moment 1: Precision (15% -> 30%)
    timeline.fromTo('.moment-1', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.05 }, 0.15)
      .to('.moment-1', { opacity: 0, y: -40, duration: 0.05 }, 0.25);

    // Moment 2: Fluidity (45% -> 60%)
    timeline.fromTo('.moment-2', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.05 }, 0.45)
      .to('.moment-2', { opacity: 0, y: -40, duration: 0.05 }, 0.55);

    // Moment 3: Power (75% -> 90%)
    timeline.fromTo('.moment-3', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.05 }, 0.75)
      .to('.moment-3', { opacity: 0, y: -40, duration: 0.05 }, 0.85);

    // Glassmorphism Overlay Info Panel (Floats in at 80%)
    timeline.fromTo('.glass-panel', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.1 }, 0.8);

    // --- Throttled Mouse Parallax for Hero Elements ---
    const xTo = gsap.quickTo('.hero-parallax', 'x', { duration: 1, ease: 'power2.out' });
    const yTo = gsap.quickTo('.hero-parallax', 'y', { duration: 1, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      // Respect reduced-motion preferences
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      xTo(x);
      yTo(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, containerRef);

  return (
    <section ref={containerRef} id="hero-start" className="relative w-full h-[600vh] bg-black selection:bg-neutral-800">
      <ProgressNav />

      {/* Pinned Wrapper holding the Canvas & Overlays */}
      <div className="pin-wrapper w-full h-screen overflow-hidden relative">

        {/* Canvas Background Centerpiece */}
        <FrameCanvas ref={canvasRef} className="absolute inset-0 z-0" />

        {/* UI Overlays Layer */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center px-6">

          {/* Main Hero Typography */}
          <div className="hero-content hero-parallax absolute flex flex-col items-center justify-center space-y-8 text-center max-w-6xl z-20 w-full px-4">
            <h1 className="inline-block text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight bg-[linear-gradient(to_right,#bf953f,#fcf6ba,#b38728,#fbf5b7,#aa771c)] bg-clip-text text-transparent drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] uppercase">
              Jabalpur Division <br/> Cricket Association
            </h1>
            
            <div className="pt-4 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pointer-events-auto">
              <AnimatedButton onClick={() => {
                const element = document.getElementById('tournaments');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}>
                Explore JDCA
              </AnimatedButton>
            </div>

            {/* Minimal Scroll Indicator */}
            <div className="absolute -bottom-32 flex flex-col items-center space-y-2 opacity-90">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white drop-shadow-md">Scroll</span>
              <div className="w-[20px] h-[34px] border-2 border-white rounded-full flex justify-center p-1 bg-black/20">
                <div className="w-[4px] h-[6px] bg-[#DF301C] rounded-full animate-bounce" />
              </div>
            </div>
          </div>

          <div id="moment-1" className="moment-1 absolute flex flex-col items-center text-center opacity-0 max-w-4xl z-20 w-full px-4">
            <h2 className="inline-block text-5xl md:text-[8rem] lg:text-[8rem] font-bold font-poppins tracking-tight bg-[linear-gradient(to_right,#bf953f,#fcf6ba,#b38728,#fbf5b7,#aa771c)] bg-clip-text text-transparent drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              Since 1999
            </h2>
          </div>

          <div id="moment-2" className="moment-2 absolute flex flex-col items-center text-center opacity-0 max-w-4xl z-20 w-full px-4">
            <h2 className="inline-block text-5xl md:text-[8rem] lg:text-[8rem] font-bold font-poppins tracking-tight bg-[linear-gradient(to_right,#bf953f,#fcf6ba,#b38728,#fbf5b7,#aa771c)] bg-clip-text text-transparent drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              Grassroots to Glory
            </h2>
          </div>

          <div id="moment-3" className="moment-3 absolute flex flex-col items-center text-center opacity-0 max-w-4xl z-20 w-full px-4">
            <h2 className="inline-block text-5xl md:text-[8rem] lg:text-[8rem] font-bold font-poppins tracking-tight bg-[linear-gradient(to_right,#bf953f,#fcf6ba,#b38728,#fbf5b7,#aa771c)] bg-clip-text text-transparent drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              The Spirit of the Game
            </h2>
          </div>

          {/* Premium Glassmorphism Metadata Panel */}
          <div className="glass-panel absolute bottom-8 left-8 pointer-events-auto opacity-0 hidden md:flex flex-col p-6 rounded border-l-4 border-emerald-500 bg-transparent/60 backdrop-blur-md shadow-2xl max-w-xs space-y-4 z-30">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-widest">Season 2026/27</span>
            </div>
            <h3 className="text-slate-900 text-base font-bold font-poppins tracking-tight">Divisional Registration</h3>
            <div className="flex justify-between text-sm text-neutral-400 font-medium border-t border-slate-200 pt-3">
              <span>Status</span>
              <span className="text-[#DF301C]">Open</span>
            </div>
            <div className="flex justify-between text-sm text-neutral-400 font-medium border-t border-slate-200 pt-2">
              <span>Deadline</span>
              <span className="text-slate-900">Oct 15, 2026</span>
            </div>
          </div>

        </div>

        {/* Subtle Visual Post-Processing (CSS-based Vignette & Grain) */}
        <div className="absolute inset-0 pointer-events-none z-30 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.6)_100%)] mix-blend-multiply" />
        <div className="absolute inset-0 pointer-events-none z-30 opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </div>
    </section>
  );
};
