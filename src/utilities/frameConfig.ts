export const FRAME_CONFIG = {
  directory: '/frames',
  totalFrames: 240,
  startFrameIndex: 1, // Images are 1-indexed (frame_001.jpg)
  endFrameIndex: 240,
  dimensions: {
    width: 1280,
    height: 720,
    aspectRatio: 1280 / 720,
  },
  
  /**
   * Generates the URL for a given frame index (0-based for JS logic).
   * Maps 0 -> frame_001.jpg
   */
  getFrameUrl: (index: number): string => {
    const frameNumber = index + 1;
    const clampedFrame = Math.max(1, Math.min(frameNumber, FRAME_CONFIG.totalFrames));
    const paddedNumber = clampedFrame.toString().padStart(3, '0');
    return `${FRAME_CONFIG.directory}/frame_${paddedNumber}.jpg`;
  },
};
