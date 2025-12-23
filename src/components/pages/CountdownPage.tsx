'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownPageProps {
  initialSeconds?: number;
}

export default function CountdownPage({ initialSeconds = 10 }: CountdownPageProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isStarted, setIsStarted] = useState(false);
  const isCompleteRef = useRef(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.code === 'Space' && !isStarted && !isCompleteRef.current) {
      e.preventDefault();
      setIsStarted(true);
    }
  }, [isStarted]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!isStarted || isCompleteRef.current) return;
    
    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) { 
          isCompleteRef.current = true;
          return 0; 
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isStarted]);

  const isComplete = secondsLeft === 0 && isStarted;

  // 黑屏背景
  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden bg-black">
      {/* 倒计时结束后保持黑屏 */}
      {!isComplete && (
        <AnimatePresence mode="wait">
          {!isStarted ? (
            // 等待开始 - 只显示数字，无提示
            <motion.div key="waiting" className="text-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div 
                className="font-body" 
                style={{ 
                  fontSize: 'clamp(12rem, 28vw, 45rem)', 
                  fontVariantNumeric: 'tabular-nums', 
                  lineHeight: 0.9, 
                  color: '#ffffff',
                  textShadow: '0 0 60px rgba(255, 255, 255, 0.5)',
                }}
              >
                {secondsLeft}
              </div>
            </motion.div>
          ) : (
            // 倒计时中
            <motion.div key="counting" className="text-center z-10">
              <AnimatePresence mode="popLayout">
                <motion.div 
                  key={secondsLeft} 
                  className="font-body" 
                  style={{ 
                    fontSize: 'clamp(12rem, 28vw, 45rem)', 
                    fontVariantNumeric: 'tabular-nums', 
                    lineHeight: 0.9, 
                    color: '#ffffff',
                    textShadow: '0 0 60px rgba(255, 255, 255, 0.5)',
                  }}
                  initial={{ scale: 1.5, opacity: 0 }} 
                  animate={{ scale: 1, opacity: 1 }} 
                  exit={{ scale: 0.5, opacity: 0 }} 
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  {secondsLeft}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      )}
      {/* 倒计时结束后就是纯黑屏 */}
    </div>
  );
}
