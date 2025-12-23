'use client';

import Image from 'next/image';

/**
 * 角落 Logo 组件 - 化学系左上角，本立科技右上角
 */
export default function LogoCorner() {
  return (
    <>
      {/* 化学系 - 左上角 */}
      <div className="absolute top-[3%] left-[3%] z-20 opacity-70">
        <div style={{ position: 'relative', width: '12vw', height: '6vw', minWidth: '120px', minHeight: '60px' }}>
          <Image 
            src="/化学系白色.png" 
            alt="化学系" 
            fill 
            sizes="12vw"
            className="object-contain"
            loading="eager"
          />
        </div>
      </div>
      {/* 本立科技 - 右上角 */}
      <div className="absolute top-[3%] right-[3%] z-20 opacity-70">
        <div style={{ position: 'relative', width: '12vw', height: '6vw', minWidth: '120px', minHeight: '60px' }}>
          <Image 
            src="/本立科技白色.png" 
            alt="本立科技" 
            fill 
            sizes="12vw"
            className="object-contain"
            loading="eager"
          />
        </div>
      </div>
    </>
  );
}
