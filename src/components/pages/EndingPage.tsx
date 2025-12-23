'use client';

import { motion } from 'framer-motion';
import BottomSilhouette from '../shared/BottomSilhouette';
import LogoCorner from '../shared/LogoCorner';

export default function EndingPage() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      <BottomSilhouette />
      <LogoCorner />

      {/* Main content */}
      <motion.div 
        className="flex flex-col items-center justify-center text-center px-[5%]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Main closing message */}
        <motion.h1 
          className="font-body"
          style={{ 
            fontSize: 'clamp(3.5rem, 8vw, 14rem)',
            marginBottom: '1.5vw',
            letterSpacing: '0.15em',
            background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 30%, #ffffff 50%, #ff00cc 70%, #ffffff 100%)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(0, 242, 255, 0.4))',
          }}
          initial={{ scale: 0.8 }}
          animate={{ 
            scale: 1,
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ 
            duration: 0.8, 
            delay: 0.2,
            backgroundPosition: { duration: 5, repeat: Infinity, ease: 'linear' }
          }}
        >
          感谢参与
        </motion.h1>

        {/* Subtitle */}
        <motion.h2 
          className="font-body"
          style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 5rem)',
            marginBottom: '2vw',
            letterSpacing: '0.1em',
            color: '#00f2ff',
            textShadow: '0 0 20px rgba(0, 242, 255, 0.6)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          &ldquo;本立之夜&rdquo; 圆满落幕
        </motion.h2>

        {/* Event branding */}
        <motion.p 
          className="font-body"
          style={{ 
            fontSize: 'clamp(1rem, 1.8vw, 3rem)',
            marginBottom: '2.5vw',
            color: 'rgba(255, 255, 255, 0.7)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          化学系2026迎新年晚会
        </motion.p>

        {/* Decorative line */}
        <motion.div 
          style={{ 
            width: '15vw',
            maxWidth: '280px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #00f2ff, #ff00cc, transparent)'
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        />

        {/* Closing wish */}
        <motion.p 
          className="font-body"
          style={{ 
            fontSize: 'clamp(0.9rem, 1.5vw, 2.5rem)',
            marginTop: '2vw',
            color: 'rgba(255, 255, 255, 0.5)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          祝大家新年快乐！
        </motion.p>
      </motion.div>
    </div>
  );
}
