'use client';

import { useRef, useSyncExternalStore } from 'react';

// Stage screen dimensions as per Requirements 9.1
const STAGE_WIDTH = 7360;
const STAGE_HEIGHT = 3060;
const ASPECT_RATIO = STAGE_WIDTH / STAGE_HEIGHT; // ~2.4:1

interface ResponsiveContainerProps {
  children: React.ReactNode;
  /** Optional className for additional styling */
  className?: string;
}

interface Dimensions {
  width: number;
  height: number;
  scale: number;
}

/**
 * Calculate the optimal dimensions to fit the viewport while maintaining aspect ratio
 */
function calculateDimensions(viewportWidth: number, viewportHeight: number): Dimensions {
  const viewportRatio = viewportWidth / viewportHeight;

  let width: number;
  let height: number;

  if (viewportRatio > ASPECT_RATIO) {
    // Viewport is wider than stage ratio - constrain by height
    height = viewportHeight;
    width = height * ASPECT_RATIO;
  } else {
    // Viewport is taller than stage ratio - constrain by width
    width = viewportWidth;
    height = width / ASPECT_RATIO;
  }

  // Calculate scale factor for content scaling
  const scale = width / STAGE_WIDTH;

  return { width, height, scale };
}

/**
 * Custom hook to subscribe to viewport size changes
 */
function useViewportSize(): { width: number; height: number } {
  const getSnapshot = () => {
    return JSON.stringify({ width: window.innerWidth, height: window.innerHeight });
  };

  const getServerSnapshot = () => {
    // Default dimensions for SSR
    return JSON.stringify({ width: 1920, height: 1080 });
  };

  const subscribe = (callback: () => void) => {
    window.addEventListener('resize', callback);
    window.addEventListener('orientationchange', callback);
    return () => {
      window.removeEventListener('resize', callback);
      window.removeEventListener('orientationchange', callback);
    };
  };

  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return JSON.parse(snapshot);
}

/**
 * ResponsiveContainer component - maintains 7360:3060 aspect ratio for stage display
 * Requirements: 9.1, 9.2, 9.3
 * 
 * This component:
 * - Preserves the stage screen aspect ratio (7360:3060 ≈ 2.4:1)
 * - Handles viewport resize events
 * - Scales content appropriately while preserving visual quality
 */
export default function ResponsiveContainer({ children, className = '' }: ResponsiveContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewport = useViewportSize();
  const dimensions = calculateDimensions(viewport.width, viewport.height);

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center bg-black ${className}`}
      style={{ overflow: 'hidden' }}
    >
      <div
        ref={containerRef}
        className="relative"
        style={{
          width: `${dimensions.width}px`,
          height: `${dimensions.height}px`,
          // Use CSS transform for smooth scaling - Requirements 9.3
          transformOrigin: 'center center',
        }}
      >
        {/* Inner container with fixed stage dimensions, scaled down */}
        <div
          className="absolute inset-0 origin-top-left"
          style={{
            width: `${STAGE_WIDTH}px`,
            height: `${STAGE_HEIGHT}px`,
            transform: `scale(${dimensions.scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Export constants and utilities for use in other components
 */
export { STAGE_WIDTH, STAGE_HEIGHT, ASPECT_RATIO, calculateDimensions };
