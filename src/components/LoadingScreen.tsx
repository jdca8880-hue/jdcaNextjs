'use client';

import React, { useEffect, useState } from 'react';
import { frameLoader, ProgressData } from '@/utilities/frameLoader';
import { cn } from '@/utilities/cn';

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState<ProgressData>({ loaded: 0, total: 240, percentage: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    frameLoader.startProgressivePreload();

    const handleProgress = (data: ProgressData) => {
      setProgress(data);
      
      // We consider 20 frames "ready" for initial interaction
      if (data.percentage >= 100 || data.loaded >= 20) {
        setTimeout(() => setIsVisible(false), 500); 
      }
    };

    frameLoader.subscribeProgress(handleProgress);

    // Fallback: don't permanently hide website if it fails completely
    const timeout = setTimeout(() => {
      setIsVisible(false);
    }, 8000); 

    return () => {
      frameLoader.unsubscribeProgress(handleProgress);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] bg-black text-white flex flex-col items-center justify-center transition-opacity duration-1000 ease-out",
        isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex flex-col items-center space-y-6 max-w-xs w-full px-6">
        <div className="text-xs tracking-[0.3em] font-light uppercase text-neutral-400">
          Loading Sequence
        </div>
        
        {/* Minimal Progress Line */}
        <div className="w-full h-[1px] bg-neutral-800 relative overflow-hidden rounded-full">
          <div 
            className="absolute top-0 left-0 h-full bg-white transition-all duration-300 ease-out"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="text-3xl font-light tabular-nums text-neutral-300 tracking-wider">
          {progress.percentage.toString().padStart(3, '0')}%
        </div>
      </div>
    </div>
  );
};
