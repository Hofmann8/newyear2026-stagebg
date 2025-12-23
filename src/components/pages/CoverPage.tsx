'use client';

import { motion } from 'framer-motion';
import BottomSilhouette from '../shared/BottomSilhouette';
import LogoCorner from '../shared/LogoCorner';

export default function CoverPage() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full px-[5%] overflow-hidden">
      <BottomSilhouette />
      <LogoCorner />
      
      {/* Main title */}
      <motion.h1 className="font-title z-10" style={{ fontSize: 'clamp(3rem, 7vw, 14rem)', marginBottom: '1.5vw', letterSpacing: '0.1em', textAlign: 'center', background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 30%, #ffffff 50%, #ff00cc 70%, #ffffff 100%)', backgroundSize: '200% 200%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: 'drop-shadow(0 0 30px rgba(0, 242, 255, 0.5)) drop-shadow(0 0 60px rgba(255, 0, 204, 0.3))' }}
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1, backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 1, ease: 'easeOut', backgroundPosition: { duration: 5, repeat: Infinity, ease: 'linear' } }}>
        化韵流光 序启新元
      </motion.h1>

      {/* Subtitle */}
      <motion.h2 className="font-body z-10" style={{ fontSize: 'clamp(1.5rem, 3vw, 6rem)', marginBottom: '3vw', letterSpacing: '0.15em', textAlign: 'center', color: '#00f2ff', textShadow: '0 0 20px rgba(0, 242, 255, 0.6), 0 0 40px rgba(0, 242, 255, 0.3)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
        &ldquo;本立之夜&rdquo; —— 化学系2026迎新年晚会
      </motion.h2>
    </div>
  );
}
