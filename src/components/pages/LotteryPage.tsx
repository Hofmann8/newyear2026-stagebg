'use client';

import { motion } from 'framer-motion';
import LogoCorner from '../shared/LogoCorner';
import BottomSilhouette from '../shared/BottomSilhouette';

interface LotteryPageProps {
  roundNumber: 1 | 2;
}

const ROUND_TITLES: Record<1 | 2, string> = {
  1: '第一轮抽奖',
  2: '第二轮抽奖',
};

export default function LotteryPage({ roundNumber }: LotteryPageProps) {
  const title = ROUND_TITLES[roundNumber];

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      <BottomSilhouette />
      <LogoCorner />
      
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DecorativeCircle size="25vw" top="10%" left="-5%" color="#00f2ff" delay={0} />
        <DecorativeCircle size="20vw" top="60%" right="-5%" color="#ff00cc" delay={0.3} />
        <DecorativeCircle size="12vw" bottom="15%" left="20%" color="#00f2ff" delay={0.6} />
      </div>

      {/* Round indicator */}
      <motion.div 
        className="font-body"
        style={{ 
          fontSize: 'clamp(1rem, 2vw, 3.5rem)',
          letterSpacing: '0.5em',
          marginBottom: '2vw',
          color: 'rgba(0, 242, 255, 0.7)',
          textShadow: '0 0 10px rgba(0, 242, 255, 0.4)',
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        ROUND {roundNumber}
      </motion.div>

      {/* Main title */}
      <motion.h1 
        className="font-body"
        style={{ 
          fontSize: 'clamp(4rem, 9vw, 16rem)',
          letterSpacing: '0.15em',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #ffd700 0%, #ffffff 30%, #00f2ff 50%, #ffffff 70%, #ff00cc 100%)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.4))',
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ 
          duration: 0.8, 
          type: 'spring',
          backgroundPosition: { duration: 3, repeat: Infinity, ease: 'linear' }
        }}
      >
        {title}
      </motion.h1>

      {/* Decorative elements */}
      <motion.div 
        className="flex items-center" 
        style={{ gap: '3vw', marginTop: '3vw' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <LotteryIcon delay={0.6} />
        <motion.div 
          style={{ 
            width: '12vw',
            maxWidth: '200px',
            height: '2px',
            background: 'linear-gradient(90deg, #00f2ff, #ffd700, #ff00cc)'
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
        <LotteryIcon delay={0.8} />
      </motion.div>

      {/* Subtitle */}
      <motion.p 
        className="font-body"
        style={{ 
          fontSize: 'clamp(1.5rem, 2.8vw, 4.5rem)',
          marginTop: '2.5vw',
          color: 'rgba(255, 215, 0, 0.8)',
          textShadow: '0 0 15px rgba(255, 215, 0, 0.5)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        ✨ 幸运时刻 ✨
      </motion.p>
    </div>
  );
}

function DecorativeCircle({ 
  size, top, left, right, bottom, color, delay 
}: { 
  size: string; top?: string; left?: string; right?: string; bottom?: string; color: string; delay: number;
}) {
  return (
    <motion.div 
      className="absolute rounded-full"
      style={{
        width: size, height: size, top, left, right, bottom,
        background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        border: `1px solid ${color}30`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1, delay }}
    />
  );
}

function LotteryIcon({ delay }: { delay: number }) {
  return (
    <motion.svg 
      viewBox="0 0 60 60"
      style={{ width: '5vw', maxWidth: '80px', height: '5vw', maxHeight: '80px' }}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.6, delay, type: 'spring' }}
    >
      <motion.polygon 
        points="30,5 35,22 53,22 39,33 44,50 30,40 16,50 21,33 7,22 25,22" 
        fill="none" 
        stroke="#ffd700" 
        strokeWidth="2"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: 'center' }}
      />
      <circle cx="30" cy="30" r="8" fill="#ff00cc" opacity="0.5" />
    </motion.svg>
  );
}
