'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Main page - redirects to control panel by default
 */
export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace('/control');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <p className="text-white">正在跳转到控制台...</p>
    </div>
  );
}
