import { FRAME_CONFIG } from './frameConfig';

export type ProgressData = { loaded: number; total: number; percentage: number };

class FrameLoader {
  private images = new Map<number, HTMLImageElement>();
  private loadingPromises = new Map<number, Promise<HTMLImageElement>>();
  private failedFrames = new Set<number>();
  private subscribers = new Set<(progress: ProgressData) => void>();
  private totalFrames = FRAME_CONFIG.totalFrames;

  /**
   * Idempotent method to load a frame. Prevents duplicate requests.
   */
  public async loadFrame(index: number): Promise<HTMLImageElement> {
    if (this.images.has(index)) {
      return this.images.get(index)!;
    }

    if (this.failedFrames.has(index)) {
      throw new Error(`Frame ${index} previously failed to load.`);
    }

    if (this.loadingPromises.has(index)) {
      return this.loadingPromises.get(index)!;
    }

    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.src = FRAME_CONFIG.getFrameUrl(index);
      
      img.onload = () => {
        this.images.set(index, img);
        this.loadingPromises.delete(index);
        this.notifyProgress();
        resolve(img);
      };

      img.onerror = (err) => {
        console.error(`[FrameLoader] Failed to load frame ${index} at ${img.src}`, err);
        this.failedFrames.add(index);
        this.loadingPromises.delete(index);
        this.notifyProgress(); 
        reject(new Error(`Failed to load frame ${index}`));
      };
    });

    this.loadingPromises.set(index, promise);
    return promise;
  }

  public getLoadedFrame(index: number): HTMLImageElement | undefined {
    return this.images.get(index);
  }

  public subscribeProgress(callback: (progress: ProgressData) => void) {
    this.subscribers.add(callback);
    this.notifyProgress(); // Give initial state immediately
  }

  public unsubscribeProgress(callback: (progress: ProgressData) => void) {
    this.subscribers.delete(callback);
  }

  private notifyProgress() {
    const loaded = this.images.size + this.failedFrames.size;
    const progress = {
      loaded,
      total: this.totalFrames,
      percentage: Math.min(100, Math.round((loaded / this.totalFrames) * 100)),
    };
    this.subscribers.forEach((cb) => cb(progress));
  }

  /**
   * Initiates the progressive loading strategy.
   * 1. Priority: frames 0..10
   * 2. Keyframes: every 10th frame
   * 3. Background fill
   */
  public async startProgressivePreload() {
    // 1. Immediate Priority (0 to 10)
    const priorityIndices = Array.from({ length: Math.min(11, this.totalFrames) }, (_, i) => i);
    await Promise.all(priorityIndices.map((i) => this.loadFrame(i).catch(() => {})));

    // 2. Keyframe Scrubbing (every 10th frame)
    const keyframes = [];
    for (let i = 11; i < this.totalFrames; i += 10) {
      keyframes.push(i);
    }
    await Promise.all(keyframes.map((i) => this.loadFrame(i).catch(() => {})));

    // 3. Background Fill (idle chunking)
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      this.backgroundFillIdle();
    } else {
      this.backgroundFillChunked();
    }
  }

  private backgroundFillIdle() {
    let currentIdx = 0;
    
    const fillNext = (deadline: IdleDeadline) => {
      while (deadline.timeRemaining() > 0 && currentIdx < this.totalFrames) {
        if (!this.images.has(currentIdx) && !this.loadingPromises.has(currentIdx)) {
          this.loadFrame(currentIdx).catch(() => {});
        }
        currentIdx++;
      }
      
      if (currentIdx < this.totalFrames) {
        window.requestIdleCallback(fillNext);
      }
    };
    
    window.requestIdleCallback(fillNext);
  }

  private backgroundFillChunked() {
    let currentIdx = 0;
    const chunkSize = 5;

    const fillNext = () => {
      for (let i = 0; i < chunkSize && currentIdx < this.totalFrames; i++, currentIdx++) {
        if (!this.images.has(currentIdx) && !this.loadingPromises.has(currentIdx)) {
          this.loadFrame(currentIdx).catch(() => {});
        }
      }
      if (currentIdx < this.totalFrames) {
        setTimeout(fillNext, 50);
      }
    };
    
    setTimeout(fillNext, 50);
  }

  /**
   * Draws a frame onto a canvas, properly handling devicePixelRatio and 'object-cover' centered alignment.
   */
  public drawFrameToCanvas(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    canvasWidth: number, // Physical pixels (CSS pixels * dpr)
    canvasHeight: number // Physical pixels
  ) {
    const imgAspect = img.width / img.height;
    const canvasAspect = canvasWidth / canvasHeight;

    let drawWidth, drawHeight;

    if (canvasAspect > imgAspect) {
      // Canvas is wider than image (aspect-wise) -> fit width
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgAspect;
    } else {
      // Canvas is taller than image -> fit height
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgAspect;
    }

    const x = (canvasWidth - drawWidth) / 2;
    const y = (canvasHeight - drawHeight) / 2;

    // Draw centered cover image (no need to clear or fill background since object-cover paints every pixel)
    ctx.drawImage(img, x, y, drawWidth, drawHeight);
  }
}

// Export singleton instance
export const frameLoader = new FrameLoader();
