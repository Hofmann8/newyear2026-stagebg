'use client';

import { useState } from 'react';

interface Hexagon {
  id: number;
  left: string;
  top: string;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  color: string;
}

interface HexGridProps {
  hexCount?: number;
}

/**
 * CSS-based hexagonal decorations - uses GPU-accelerated CSS animations
 */
export default function HexGrid({ hexCount = 12 }: HexGridProps) {
  // Use lazy initialization
  const [hexagons] = useState<Hexagon[]>(() =>
    Array.from({ length: hexCount }, (_, i) => {
      const edge = Math.random();
      let left: string, top: string;
      
      if (edge < 0.25) {
        left = `${Math.random() * 25}%`;
        top = `${Math.random() * 100}%`;
      } else if (edge < 0.5) {
        left = `${75 + Math.random() * 25}%`;
        top = `${Math.random() * 100}%`;
      } else if (edge < 0.75) {
        left = `${Math.random() * 100}%`;
        top = `${Math.random() * 25}%`;
      } else {
        left = `${Math.random() * 100}%`;
        top = `${75 + Math.random() * 25}%`;
      }

      return {
        id: i,
        left,
        top,
        size: 40 + Math.random() * 30,
        rotation: Math.random() * 360,
        delay: Math.random() * 3,
        duration: 6 + Math.random() * 4,
        color: Math.random() > 0.5 ? '#00f2ff' : '#ffffff',
      };
    })
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 3 }}>
      {hexagons.map((hex) => (
        <div
          key={hex.id}
          className="absolute animate-hex-pulse"
          style={{
            left: hex.left,
            top: hex.top,
            width: hex.size,
            height: hex.size,
            transform: `translate(-50%, -50%) rotate(${hex.rotation}deg)`,
            animationDelay: `${hex.delay}s`,
            animationDuration: `${hex.duration}s`,
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
              fill="none"
              stroke={hex.color}
              strokeWidth="1"
              opacity="0.15"
            />
            <line x1="50" y1="50" x2="50" y2="20" stroke={hex.color} strokeWidth="0.5" opacity="0.1" />
            <line x1="50" y1="50" x2="76" y2="35" stroke={hex.color} strokeWidth="0.5" opacity="0.1" />
            <line x1="50" y1="50" x2="76" y2="65" stroke={hex.color} strokeWidth="0.5" opacity="0.1" />
            <line x1="50" y1="50" x2="50" y2="80" stroke={hex.color} strokeWidth="0.5" opacity="0.1" />
            <line x1="50" y1="50" x2="24" y2="65" stroke={hex.color} strokeWidth="0.5" opacity="0.1" />
            <line x1="50" y1="50" x2="24" y2="35" stroke={hex.color} strokeWidth="0.5" opacity="0.1" />
          </svg>
        </div>
      ))}
    </div>
  );
}
