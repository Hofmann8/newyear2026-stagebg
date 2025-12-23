'use client';

import { motion } from 'framer-motion';
import LogoCorner from '../shared/LogoCorner';
import BottomSilhouette from '../shared/BottomSilhouette';

interface SpeechPageProps {
  speakerNumber: 1 | 2;
}

export default function SpeechPage({ speakerNumber }: SpeechPageProps) {
  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full px-[5%] overflow-hidden">
      <BottomSilhouette />
      <LogoCorner />
      
      <motion.div 
        className="z-10 text-center"
        style={{ maxWidth: '90%' }}
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.8 }}
      >
        {speakerNumber === 1 ? (
          // 致辞页1: 胡吉明
          <div 
            className="font-body" 
            style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 10rem)', 
              letterSpacing: '0.08em',
              lineHeight: 1.6,
              color: '#ffffff',
              textShadow: '0 0 30px rgba(0, 242, 255, 0.6), 0 0 60px rgba(255, 0, 204, 0.4)',
              textAlign: 'center',
            }}
          >
            <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.45em', marginBottom: '0.3em', whiteSpace: 'nowrap', textAlign: 'center' }}>
              化学系党委书记兼副系主任
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ color: '#00f2ff', fontSize: '1.1em', fontWeight: 600 }}>胡吉明</span>
              {' '}
              <span>致辞</span>
            </div>
          </div>
        ) : (
          // 致辞页2: 吴政杰
          <div 
            className="font-body" 
            style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 10rem)', 
              letterSpacing: '0.08em',
              lineHeight: 1.6,
              color: '#ffffff',
              textShadow: '0 0 30px rgba(0, 242, 255, 0.6), 0 0 60px rgba(255, 0, 204, 0.4)',
              textAlign: 'center',
            }}
          >
            <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.35em', marginBottom: '0.4em', whiteSpace: 'nowrap', textAlign: 'center' }}>
              化学系89级研究生系友、浙江本立科技股份有限公司董事长
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ color: '#00f2ff', fontSize: '1.1em', fontWeight: 600 }}>吴政杰</span>
              {' '}
              <span>致辞</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
