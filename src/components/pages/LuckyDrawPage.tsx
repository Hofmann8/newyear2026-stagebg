'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import LogoCorner from '../shared/LogoCorner';
import BottomSilhouette from '../shared/BottomSilhouette';

interface LuckyDrawPageProps {
  maxValue: number;
  isDrawing: boolean;
  result: number | null;
}

export default function LuckyDrawPage({ maxValue, isDrawing, result }: LuckyDrawPageProps) {
  const [displayNumber, setDisplayNumber] = useState<number>(1);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  const rollNumber = useCallback(() => {
    setDisplayNumber(Math.floor(Math.random() * maxValue) + 1);
  }, [maxValue]);

  useEffect(() => {
    if (isDrawing) {
      // 100ms 间隔，减少渲染压力
      const rollInterval = setInterval(rollNumber, 100);
      animationRef.current = rollInterval;
      return () => {
        if (animationRef.current) {
          clearInterval(animationRef.current);
        }
      };
    } else if (animationRef.current) {
      clearInterval(animationRef.current);
      animationRef.current = null;
    }
  }, [isDrawing, rollNumber]);

  const showResult = !isDrawing && result !== null;
  const numberToShow = showResult ? result : displayNumber;

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      <BottomSilhouette />
      <LogoCorner />
      
      {/* Title */}
      <h2 
        className="font-body"
        style={{ 
          fontSize: 'clamp(2rem, 4vw, 7rem)',
          marginBottom: '2vh',
          letterSpacing: '0.3em',
          color: '#00f2ff',
          textShadow: '0 0 30px rgba(0, 242, 255, 0.8)',
        }}
      >
        幸运奖抽取
      </h2>

      {/* Number display container */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'clamp(300px, 30vw, 700px)',
          height: 'clamp(150px, 20vh, 300px)',
          borderRadius: '2rem',
          background: 'linear-gradient(135deg, rgba(0, 242, 255, 0.1) 0%, rgba(255, 0, 204, 0.1) 100%)',
          border: `4px solid ${showResult ? '#ffd700' : '#00f2ff'}`,
          transform: 'translate3d(0,0,0)',
          willChange: 'transform',
          boxShadow: showResult 
            ? '0 0 30px rgba(255, 215, 0, 0.5), inset 0 0 30px rgba(255, 215, 0, 0.1)'
            : '0 0 20px rgba(0, 242, 255, 0.4), inset 0 0 20px rgba(0, 242, 255, 0.1)',
        }}
      >
        <span 
          className="font-body"
          style={{ 
            fontSize: 'clamp(4rem, 12vh, 10rem)',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1,
            color: showResult ? '#ffd700' : '#ffffff',
            textShadow: isDrawing
              ? 'none'
              : showResult 
                ? '0 0 25px rgba(255, 215, 0, 0.9)' 
                : '0 0 15px rgba(0, 242, 255, 0.6)',
          }}
        >
          {numberToShow}
        </span>
      </div>

      {/* Status indicator */}
      <div style={{ marginTop: '2vh' }}>
        {isDrawing ? (
          <p 
            className="font-body"
            style={{ 
              fontSize: 'clamp(1.2rem, 2vw, 3.5rem)', 
              color: '#ff00cc', 
              textShadow: '0 0 20px rgba(255, 0, 204, 0.7)',
              animation: 'blink 0.8s ease-in-out infinite',
            }}
          >
            抽取中...
          </p>
        ) : showResult ? (
          <motion.p 
            className="font-body"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 5rem)', color: '#ffd700', textShadow: '0 0 25px rgba(255, 215, 0, 0.9)' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            🎉 恭喜中奖！🎉
          </motion.p>
        ) : (
          <p className="font-body" style={{ fontSize: 'clamp(1.2rem, 2vw, 3.5rem)', color: 'rgba(255, 255, 255, 0.5)' }}>
            等待抽取
          </p>
        )}
      </div>

      {/* Range indicator */}
      <p 
        className="font-body"
        style={{ fontSize: 'clamp(0.9rem, 1.5vw, 2.5rem)', marginTop: '1vh', color: 'rgba(255, 255, 255, 0.5)' }}
      >
        抽取范围: 1 - {maxValue}
      </p>
    </div>
  );
}
