'use client';

import React, { useEffect, useState } from 'react';
import { frameLoader, ProgressData } from '@/utilities/frameLoader';
import { cn } from '@/utilities/cn';

export const FrameLoaderProgress: React.FC = () => {
  const [progress, setProgress] = useState<ProgressData>({ loaded: 0, total: 240, percentage: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Initiate progressive preload
    frameLoader.startProgressivePreload();

    const handleProgress = (data: ProgressData) => {
      setProgress(data);
      
      // Hide loader once the priority threshold (e.g. initial 20 frames) is reached
      // or if it completely loads. It continues in the background invisibly.
      if (data.percentage >= 100 || data.loaded > 20) {
        setTimeout(() => setIsVisible(false), 800);
      }
    };

    frameLoader.subscribeProgress(handleProgress);

    return () => {
      frameLoader.unsubscribeProgress(handleProgress);
    };
  }, []);

  if (!isVisible && progress.percentage === 100) {
    return null; // completely unmount once fully loaded and hidden
  }

  return (
    <div
      className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-1000 ease-out pointer-events-none",
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
      )}
    >
      <div className="flex items-center space-x-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
        <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
        <span className="text-xs font-mono font-medium text-white/90 tracking-wide">
          Loading Sequences... {progress.percentage}%
        </span>
      </div>
    </div>
  );
};
