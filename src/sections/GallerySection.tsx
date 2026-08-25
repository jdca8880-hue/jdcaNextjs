'use client';

import React from 'react';
import { cn } from '@/utilities/cn';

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
  // Curated images for the grid (fallback to hardcoded if no sanity data)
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

  return (
    <section id="gallery" className="w-full py-24 md:py-32 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 relative z-20 mb-16">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500 mb-4 text-center">Visual Journey</h2>
        <h3 className="text-[4rem] md:text-6xl font-black font-poppins tracking-tight text-slate-900 text-center">Latest Moments</h3>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {imageUrls.map((src, idx) => (
            <div 
              key={idx} 
              className="relative w-full overflow-hidden rounded-2xl group border border-slate-200 shadow-xl break-inside-avoid"
            >
              <img 
                src={src} 
                alt="JDCA Moment" 
                className="w-full h-auto object-cover saturate-[0.7] group-hover:saturate-110 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase text-sm border border-white/50 px-4 py-2 rounded-full backdrop-blur-md">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
