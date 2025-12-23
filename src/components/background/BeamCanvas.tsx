'use client';

import { useState } from 'react';

interface Beam {
  id: number;
  angle: number;
  color: string;
  delay: number;
  duration: number;
  width: number;
}

interface BeamCanvasProps {
  beamCount?: number;
}

/**
 * CSS-based light beams - uses GPU-accelerated CSS animations for better performance
 */
export default function BeamCanvas({ beamCount = 6 }: BeamCanvasProps) {
  // Use lazy initialization
  const [beams] = useState<Beam[]>(() =>
    Array.from({ length: beamCount }, (_, i) => {
      const angle = -60 + (120 / (beamCount - 1)) * i;
      const isCyan = i % 2 === 0;
      return {
        id: i,
        angle,
        color: isCyan ? '#00f2ff' : '#ff00cc',
        delay: i * 0.3,
        duration: 4 + Math.random() * 2,
        width: 60 + Math.random() * 40,
      };
    })
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
      {beams.map((beam) => (
        <div
          key={beam.id}
          className="absolute bottom-0 left-1/2 origin-bottom animate-beam-pulse"
          style={{
            width: beam.width,
            height: '150%',
            transform: `translateX(-50%) rotate(${beam.angle}deg)`,
            background: `linear-gradient(to top, ${beam.color}00 0%, ${beam.color}30 30%, ${beam.color}10 70%, ${beam.color}00 100%)`,
            animationDelay: `${beam.delay}s`,
            animationDuration: `${beam.duration}s`,
            filter: 'blur(20px)',
            mixBlendMode: 'screen',
          }}
        />
      ))}
    </div>
  );
}
