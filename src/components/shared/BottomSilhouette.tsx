'use client';

import Image from 'next/image';

/**
 * 底部海纳苑剪影组件 - 每个页面底部都显示
 */
export default function BottomSilhouette() {
  return (
    <div className="absolute bottom-0 left-0 right-0 opacity-25 pointer-events-none z-0" style={{ height: '27vh' }}>
      <div className="relative w-full h-full">
        <Image 
          src="/海纳苑白色.png" 
          alt="海纳苑剪影" 
          fill 
          sizes="100vw"
          className="object-contain object-bottom"
          loading="eager"
        />
      </div>
    </div>
  );
}
