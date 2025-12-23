'use client';

import { motion } from 'framer-motion';
import LogoCorner from '../shared/LogoCorner';
import BottomSilhouette from '../shared/BottomSilhouette';

interface ChapterPageProps {
  chapterNumber: 1 | 2 | 3;
  title?: string;
}

const DEFAULT_TITLES: Record<1 | 2 | 3, string> = { 
  1: '元素初绽・暖韵迎新', 
  2: '键连心意・青春驰响', 
  3: '新元聚变・梦启新程' 
};
const CHAPTER_NUMERALS: Record<1 | 2 | 3, string> = { 1: '壹', 2: '贰', 3: '叁' };
const CHAPTER_LABELS: Record<1 | 2 | 3, string> = { 1: '第一篇章', 2: '第二篇章', 3: '第三篇章' };

export default function ChapterPage({ chapterNumber, title }: ChapterPageProps) {
  const displayTitle = title || DEFAULT_TITLES[chapterNumber];
  const numeral = CHAPTER_NUMERALS[chapterNumber];
  const label = CHAPTER_LABELS[chapterNumber];

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      <BottomSilhouette />
      <LogoCorner />
      
      <HexDecoration position="top-left" delay={0.2} />
      <HexDecoration position="top-right" delay={0.4} />

      <motion.div className="absolute font-body" style={{ fontSize: 'clamp(12rem, 28vw, 45rem)', opacity: 0.08, color: '#00f2ff' }}
        initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1, type: 'spring' }}>{numeral}</motion.div>

      <motion.p className="font-body z-10" style={{ fontSize: 'clamp(1.5rem, 3vw, 5rem)', marginBottom: '1vw', letterSpacing: '0.3em', color: 'rgba(0, 242, 255, 0.8)', textShadow: '0 0 15px rgba(0, 242, 255, 0.5)' }}
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>{label}</motion.p>

      <motion.h1 className="z-10 font-body" style={{ fontSize: 'clamp(3rem, 7vw, 12rem)', letterSpacing: '0.1em', textAlign: 'center', background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 40%, #ff00cc 60%, #ffffff 100%)', backgroundSize: '200% 200%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: 'drop-shadow(0 0 30px rgba(0, 242, 255, 0.5)) drop-shadow(0 0 60px rgba(255, 0, 204, 0.3))' }}
        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0, backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 0.8, delay: 0.3, backgroundPosition: { duration: 4, repeat: Infinity, ease: 'linear' } }}>{displayTitle}</motion.h1>

      <motion.div style={{ width: '25vw', maxWidth: '500px', height: '3px', marginTop: '2vw', background: 'linear-gradient(90deg, transparent, #00f2ff, #ff00cc, transparent)' }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.6 }} />

      <motion.p className="font-body" style={{ fontSize: 'clamp(1rem, 2vw, 3.5rem)', marginTop: '1.5vw', letterSpacing: '0.5em', color: 'rgba(0, 242, 255, 0.7)', textShadow: '0 0 10px rgba(0, 242, 255, 0.4)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }}>CHAPTER {chapterNumber}</motion.p>
    </div>
  );
}

function HexDecoration({ position, delay }: { position: 'top-left' | 'top-right'; delay: number }) {
  const positionStyles: Record<string, React.CSSProperties> = { 'top-left': { top: '5%', left: '5%' }, 'top-right': { top: '5%', right: '5%' } };
  return (
    <motion.div className="absolute" style={positionStyles[position]} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.3 }} transition={{ duration: 0.6, delay }}>
      <motion.svg viewBox="0 0 120 120" style={{ width: '8vw', maxWidth: '150px', height: '8vw', maxHeight: '150px' }} animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
        <polygon points="60,5 110,32.5 110,87.5 60,115 10,87.5 10,32.5" fill="none" stroke="#00f2ff" strokeWidth="1" />
        <polygon points="60,20 95,40 95,80 60,100 25,80 25,40" fill="none" stroke="#ff00cc" strokeWidth="1" opacity="0.5" />
        <circle cx="60" cy="60" r="3" fill="#00f2ff" opacity="0.8" />
      </motion.svg>
    </motion.div>
  );
}
