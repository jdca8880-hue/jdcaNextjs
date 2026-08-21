'use client';

import React, { useRef, useEffect, useImperativeHandle, forwardRef, useCallback } from 'react';
import { frameLoader } from '@/utilities/frameLoader';
import { cn } from '@/utilities/cn';

export interface FrameCanvasRef {
  renderFrame: (index: number) => void;
  getCurrentFrameIndex: () => number;
  isFrameLoaded: (index: number) => boolean;
}

interface FrameCanvasProps {
  className?: string;
}

export const FrameCanvas = forwardRef<FrameCanvasRef, FrameCanvasProps>(({ className = '' }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const currentFrameIndexRef = useRef<number>(0);
  const lastDrawnFrameIndexRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const drawCurrentFrame = useCallback(() => {
    if (!canvasRef.current || !containerRef.current) return;
    
    const canvas = canvasRef.current;
    // optimization: alpha: false, desynchronized: true (bypasses standard compositor for lower latency)
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true }); 
    if (!ctx) return;

    const img = frameLoader.getLoadedFrame(currentFrameIndexRef.current);
    if (!img) return; // frame not loaded yet

    frameLoader.drawFrameToCanvas(ctx, img, canvas.width, canvas.height);
    lastDrawnFrameIndexRef.current = currentFrameIndexRef.current;
  }, []);

  const renderFrame = useCallback((index: number, force = false) => {
    if (!force && index === lastDrawnFrameIndexRef.current) return; // Deduplication
    
    currentFrameIndexRef.current = index;
    
    const img = frameLoader.getLoadedFrame(index);
    if (img) {
      drawCurrentFrame();
    } else {
      // Fast track this frame if it's not loaded
      frameLoader.loadFrame(index).then(() => {
        if (currentFrameIndexRef.current === index) {
          drawCurrentFrame();
        }
      }).catch(console.error);
    }
  }, [drawCurrentFrame]);

  useImperativeHandle(ref, () => ({
    renderFrame,
    getCurrentFrameIndex: () => currentFrameIndexRef.current,
    isFrameLoaded: (index: number) => !!frameLoader.getLoadedFrame(index),
  }), [renderFrame]);

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current || !containerRef.current) return;
      
      const container = containerRef.current;
      const canvas = canvasRef.current;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap DPR at 2 for performance

      // Ensure exact physical pixels mapping
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      // Force redraw on resize
      lastDrawnFrameIndexRef.current = null;
      drawCurrentFrame();
    };

    const resizeObserver = new ResizeObserver(() => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = requestAnimationFrame(handleResize);
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Set initial size and initial frame render
    handleResize();
    renderFrame(0);

    return () => {
      resizeObserver.disconnect();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [drawCurrentFrame, renderFrame]);

  return (
    <div ref={containerRef} className={cn("w-full h-full relative overflow-hidden bg-black", className)}>
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute inset-0 block"
      />
    </div>
  );
});

FrameCanvas.displayName = 'FrameCanvas';
