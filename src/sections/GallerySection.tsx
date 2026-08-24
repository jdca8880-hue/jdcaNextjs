'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/utilities/cn';
import { useGSAPContext } from '@/hooks/useGSAPContext';

interface GalleryImage {
  _id: string;
  title?: string;
  date?: string;
  description?: string;
  imageUrl?: string;
}

interface GallerySectionProps {
  images?: GalleryImage[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ images: sanityImages = [] }) => {
  const containerRef = useRef<HTMLElement>(null);
  const column1Ref = useRef<HTMLDivElement>(null);
  const column2Ref = useRef<HTMLDivElement>(null);
  const column3Ref = useRef<HTMLDivElement>(null);

  // Curated images for the parallax grid (fallback to hardcoded if no sanity data)
  const defaultImages = [
    'https://images.pexels.com/photos/3628912/pexels-photo-3628912.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3643039/pexels-photo-3643039.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/11038234/pexels-photo-11038234.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2821215/pexels-photo-2821215.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2566023/pexels-photo-2566023.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2821216/pexels-photo-2821216.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3643041/pexels-photo-3643041.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3643040/pexels-photo-3643040.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1633512/pexels-photo-1633512.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1553572/pexels-photo-1553572.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1841320/pexels-photo-1841320.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3382431/pexels-photo-3382431.jpeg?auto=compress&cs=tinysrgb&w=600',
  ];

  const imageUrls = sanityImages.length > 0 
    ? sanityImages.map(img => img.imageUrl || defaultImages[0])
    : defaultImages;

  // Distribute images into 3 columns
  const col1 = imageUrls.slice(0, Math.ceil(imageUrls.length / 3));
  const col2 = imageUrls.slice(Math.ceil(imageUrls.length / 3), Math.ceil((imageUrls.length / 3) * 2));
  const col3 = imageUrls.slice(Math.ceil((imageUrls.length / 3) * 2));

  useGSAPContext(() => {
    // Parallax scrolling for columns
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      }
    });

    // Outer columns move up faster
    tl.to([column1Ref.current, column3Ref.current], {
      y: -250,
      ease: 'none',
    }, 0);

    // Center column moves down (relative to the container)
    tl.to(column2Ref.current, {
      y: 150,
      ease: 'none',
    }, 0);

  }, containerRef);

  const renderColumn = (ref: React.RefObject<HTMLDivElement | null>, imgs: string[], className?: string) => (
    <div ref={ref} className={cn("flex flex-col gap-6 w-full relative", className)}>
      {imgs.map((src, idx) => (
        <div key={idx} className="relative w-full overflow-hidden rounded-2xl group border border-slate-200 shadow-xl" style={{ aspectRatio: idx % 2 === 0 ? '3/4' : '4/3' }}>
          <img 
            src={src} 
            alt="JDCA Moment" 
            className="w-full h-full object-cover saturate-[0.7] group-hover:saturate-110 transition-all duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-white font-bold tracking-widest uppercase text-sm border border-white/50 px-4 py-2 rounded-full backdrop-blur-md">View</span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section ref={containerRef} id="gallery" className="w-full py-24 md:py-32 bg-transparent overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 relative z-20 mb-16">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500 mb-4 text-center">Visual Journey</h2>
        <h3 className="text-[6rem] md:text-6xl font-black font-poppins tracking-tight text-slate-900 text-center">Latest Moments</h3>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-[800px] overflow-hidden relative">
        {/* Gradient fades for top and bottom to seamlessly blend */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#FBE8CE] to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FBE8CE] to-transparent z-10 pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative" style={{ height: '1400px', top: '-200px' }}>
          {renderColumn(column1Ref, col1, "hidden md:flex")}
          {renderColumn(column2Ref, col2, "mt-12 md:-mt-48")}
          {renderColumn(column3Ref, col3, "hidden md:flex")}
        </div>
      </div>
    </section>
  );
};
